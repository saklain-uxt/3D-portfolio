
import {useRef} from 'react'
import {useFrame} from '@react-three/fiber'
import {easing} from 'maath'


const HeroCamera = ({children,isMobile}) => {

    const groupRef=useRef();

    useFrame((state, delta) => {
        easing.damp3(
            state.camera.position,  // The vector to animate
            [0, 0, 5],            // Target position as [x, y, z]
            0.25,                  // Smoothing time
            delta                  // Frame delta time
        );

        if(!isMobile){
            easing.dampE(
                groupRef.current.rotation,  // The vector to animate
                [-state.pointer.y/8, -state.pointer.x/5, 0],            // Target position as [x, y, z]
                0.25,                  // Smoothing time
                delta                  // Frame delta time
            );
        }
    });


    return (
        <group ref={groupRef} scale={isMobile?1:1.2}>{children}</group>
    )
}
export default HeroCamera
