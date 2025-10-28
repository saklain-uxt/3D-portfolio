import React, {Suspense} from 'react'
import { Canvas } from '@react-three/fiber'
import HackerRoom from "../components/HackerRoom.jsx";
import CanvasLoader from "../components/CanvasLoader";
  //import {Leva,useControls} from "leva";
import {useMediaQuery} from "react-responsive";
import {calculateSizes} from "../constants/index.js";
import Target from "../components/Target.jsx";
import ReactLogo from "../components/ReactLogo.jsx";
import Cube from "../components/Cube.jsx";
import Model from "../components/Model.jsx";
import HeroCamera from "../components/HeroCamera.jsx";
import Button from "../components/Button.jsx";





const Hero = () => {

    // const x=useControls('Target',{
    //     positionX:{
    //         value:2.5,
    //         min:-10,
    //         max:10,
    //
    //     },
    //     positionY:{
    //         value:2.5,
    //         min:-10,
    //         max:10,
    //
    //     },
    //     positionZ:{
    //         value:2.5,
    //         min:-10,
    //         max:10,
    //
    //     },
    //     rotationX:{
    //         value:0,
    //         min:-10,
    //         max:10,
    //
    //     },
    //     rotationY:{
    //         value:0,
    //         min:-12,
    //         max:10,
    //
    //     },
    //     rotationZ:{
    //         value:0,
    //         min:-10,
    //         max:10,
    //
    //     },
    //     scale:{
    //         value:1,
    //         min:-0.1,
    //         max:10,
    //
    //     },
    //
    // })
    const isSmall=useMediaQuery({maxWidth: 480})
    const isMobile=useMediaQuery({maxWidth: 768})
    const isTablet=useMediaQuery({minWidth:769,maxWidth:1024});

const size=calculateSizes(isSmall,isMobile,isTablet);
    return (
        <section className="min-h-screen  w-full flex flex-col relative">
            <div className="w-full mx-auto    flex flex-col sm:mt-36 mt-20 c-space gap-3">
                <p className="sm:text-3xl text-2xl font-medium text-white text-center  font-generalsans">Hi, my name is saklain khan <span className="waving-hand ">👋</span></p>
                 <p className="hero_tag text-gray_gradient ">Building Products & Brand</p>
                <div className="w-full h-full absolute inset-0 mt-100">
                    {/*<Leva/>*/}
                    <Canvas className="w-full h-full">
                        <Suspense fallback={<CanvasLoader/>}>
                            <perspectiveCamera makeDefault position={[0, 0, 20]} />
                            <HeroCamera isMobile={isMobile}>
                                <HackerRoom
                                    //scale={0.02}
                                    // position={[0,-2,0]}
                                    // rotation={[0,280,0]}
                                    position={size.deskPosition}
                                    rotation={[0,-Math.PI,0]}

                                    scale={ size.deskScale}/>
                            </HeroCamera>

                               <group>
                                <Target
                                   scale={size.targetScale}
                                    position={size.targetPosition}

                                //position={[x.positionX,x.positionY,x.positionZ]}
                                //rotation={[x.rotationX,x.rotationY,x.rotationZ]}
                                //scale={x.scale}

                               // position={[-1.9,-1.3,1.7]}
                                //scale={0.3}
                                />
                                   <ReactLogo
                                  // scale={size.reactLogoScale}
                                   position={size.reactLogoPosition}
                                   scale={size.ReactScale}
                                   />
                                   <Cube position={size.cubePosition}
                                         scale={size.cubeScale}

                                   />
                                   <Model position={[-0.7,-2.5,0]}
                                          scale={0.3}
                                   />

                               </group>





                            <ambientLight intensity={1} />

                            <directionalLight position={[10, 10, 5]} intensity={5} />
                            <pointLight position={[10, 10, 10]} />


                        </Suspense>
                    </Canvas>
                </div>

            </div>

            <div className="absolute bottom-1.5 left-0 right-0 w-full z-10 c-space">
                <a href="#about" className="w-fit">
                   <Button name="Let's work together" isBeam containerClass="sm:w-fit w-full sm:min-w-96"/>
                </a>

            </div>
        </section>

    )
}
export default Hero
