import React, {Suspense} from 'react'
import {myProjects} from "../constants/index.js";
import {useState} from "react";
import {Canvas} from "@react-three/fiber";
import {Center, OrbitControls} from '@react-three/drei';
import CanvasLoader from "../components/CanvasLoader.jsx";
import DemoComputer from "../components/DemoComputer.jsx";



const Project = () => {
    const projectCount=myProjects.length;
    const [selectedProjectIndex,setSelectedProjectIndex]=useState(0);



    const currentProject=myProjects[selectedProjectIndex];

    const handelNavigation=(direction)=>{
        setSelectedProjectIndex((prevIndex)=>{
            if(direction==='previous'){
                return prevIndex===0?projectCount-1:prevIndex-1;
            }else{
                return prevIndex===projectCount-1?0:prevIndex+1;
            }
        })

    }


    return (
        <section className="c-space my-20  " id="work" >
            <p className="head-text">My work</p>

            <div className="grid lg:grid-cols-2 grid-cols-1 mt-12 gap-5 w-full">
                <div className="flex flex-col gap-5 relative sm:p-10 py-10 px-5 shadow-2xl shadow-red-100">
                    <div className="absolute right-0 top-0">
                        <img src={currentProject.spotlight} alt="spotlight" className="w-full h-96 object-fit rounded-xl"/>


                    </div>
                    <div className="p-3 backdrop-blur-3xl backdrop-filter w-fit rounded-lg " style={currentProject.logoStyle}>
                        <img src={currentProject.logo} alt="logo" className="w-10 h-10 shadow-sm"/>

                    </div>
                    <div className="flex flex-col gap-5 text-white-600 my-5">
                        <p className="text-white text-2xl font-semibold animatedText">{currentProject.title}</p>
                        <p className="animatedText">{currentProject.desc}</p>
                        <p className="animatedText">{currentProject.subdesc}</p>

                    </div>
                    <div className="flex items-center justify-center flex-wrap gap-5 ">
                        <div className="flex items-center gap-3">
                            {currentProject.tags.map((tag, index) => (
                                <div key={index} className="tech-logo" >
                                    <img src={tag.path} alt={tag.name}/>

                                </div>


                            ))}
                        </div>
                        <a className="flex items-center gap-2 cursor-pointer text-white-600" href={currentProject.href} target="_blank" rel="noopener noreferrer">
                            <p>Check Live Site</p>
                            <img src="/assets/arrow-up.png" className="w-3 h-3" alt="arrow-up"/>

                        </a>
                    </div>
                    <div className="flex justify-between item-center mt-7">
                        <button className="arrow-btn" onClick={()=>handelNavigation('previous')}>
                            <img src="/assets/left-arrow.png" className="w-4 h-4" alt="arrow-up"/>

                        </button>
                        <button className="arrow-btn" onClick={()=>handelNavigation('next')}>
                            <img src="/assets/right-arrow.png" className="w-4 h-4" alt="arrow-up"/>

                        </button>

                    </div>



                </div>


                <div className="border border-black-300 bg-black-200 rounded-lg h-96 md:h-full">
                    <Canvas>
                        <ambientLight intensity={Math.PI/2} />
                        <directionalLight position={[10,10,5]} />
                             <Center>
                            <Suspense fallback={<CanvasLoader/>}>
                                <group rotation={[0,-0.1,0]} position={[0,-3,0]} scale={2}>
                                    <DemoComputer texture={currentProject.texture}/>

                                </group>
                                <OrbitControls maxPolarAngle={Math.PI/2} enableZoom={false} />

                            </Suspense>
                             </Center>


                    </Canvas>

                </div>
            </div>



        </section>
    )
}
export default Project
