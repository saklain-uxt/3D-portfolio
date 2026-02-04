import {useGLTF} from '@react-three/drei'
import {useRef} from 'react'
import {gsap} from 'gsap'
import {useGSAP} from "@gsap/react";

const Target = (props) => {
     const targetRef=useRef();

    //const {scene}=useGLTF('https://vazxmixjsiawhamofees.supabase.co/storage/v1/object/public/models/target-stand/model.gltf')

    useGSAP(()=>{
        gsap.to(targetRef.current.position, {
            y: targetRef.current.position.y + 0.2,

            duration: 1.5,
            yoyo: true,
            repeat: -1,
            ease: 'power2.out'
        })
    })


    return (
        <mesh {...props
              } ref={targetRef}  >
            <primitive object={scene}/>
        </mesh>
    )
}
export default Target
