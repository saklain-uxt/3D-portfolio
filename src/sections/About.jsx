import React from 'react'
import Globe from 'react-globe.gl'
import Button from '../components/Button'
import {useState} from "react";

const About = () => {
    const [hascopied,sethascopied]=useState(false);

    const handleCopy=()=>{
        navigator.clipboard.writeText("saklainkhan728@gmail.com")
        sethascopied(true);
        setTimeout(() => {
            sethascopied(false);
        }, 2000);
    }
    return (
        <section className="c-space my-20" id="about">
          <div className="grid xl:grid-cols-3 xl:grid-rows-6 md:grid-cols-2 grid-cols-1 gap-5 h-full">
              <div className="col-span-1 xl:row-span-3">
                  <div className="grid-container">
                      <img src="/assets/grid1.png" alt="grid-1" className="w-full sm:h-[276px] h-fit object-contain"/>
                      <div>
                          <p className="grid-headtext">Hi,I'm Saklain Khan</p>
                          <p className="grid-subtext">i am Aspring Software developer. i have honed my skills in frontend and backend development</p>
                      </div>

                  </div>

              </div>

              <div className="col-span-1 xl:row-span-3">
                  <div className="grid-container">
                      <img src="/assets/grid2.png" alt="grid-2" className="w-full sm:h-[276px] h-fit object-contain"/>
                      <div>
                          <p className="grid-headtext">Tech  Stack</p>
                          <p className="grid-subtext">I specilize in Javascript/Typescript/java/React/Nodejs..</p>
                      </div>


                  </div>

              </div>

              <div className="col-span-1 xl:row-span-4">
                  <div className="grid-container">
                      <div className="rounded-3xl w-full sm:h-[326px] h-fit justify-center item-center">
                          <Globe

                              height={326}
                              width={326}
                              backgroundColor="rgb(0,0,0,0)"
                              backgroundImageOpacity={0.5}
                              showAtmosphere
                              showGraticules
                              globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
                              bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                              labelsData={[{ lat: 26, lng: 80, text: 'i am here', color: 'red', size: 35 }]}


                          />


                      </div>
                      <div>
                          <p className="grid-headtext">I work remotely accros most timezones</p>
                          <p className="grid-subtext"> I am based in India,with remote work available </p>
                        <a href="#contact">
                            <Button name="Contact Me" isBeam containerClass='w-full mt-10' />
                        </a>
                      </div>


                  </div>
              </div>

              <div className="xl:col-span-2 xl:row-span-3">
                  <div className="grid-container">
                      <img src="/assets/grid3.png" alt="grid-3" className="w-full sm:h-[266px] h-fit object-contain"/>
                        <div>
                            <p className="grid-headtext">My passion for coading</p>
                            <p className="grid-subtext">I love solving problem.i sloved 150+ DSA problems accros different platforms</p>
                        </div>

                  </div>

              </div>
              <div className="xl:col-span-1 xl:row-span-2">
                  <div className="grid-container">
                      <img src="/assets/grid4.png" alt="grid-4" className="w-full md:h-[126px] sm:h-[276] h-fit object-cover sm:object-top"/>
                        <div className="space-y-2">
                            <p className="grid-subtext text-center ">Contact me</p>
                            <div className="copy-container" onClick={handleCopy}>
                                <img src={hascopied ?"assets/tick.svg":"assets/copy.svg" } alt="copy"/>
                                <p className="lg:text-2xl md:text-xl font-medium text-gray_gradient text-white">saklainkhan728@gmail.com</p>

                            </div>

                        </div>

                  </div>


              </div>




          </div>


        </section>
    )
}
export default About
