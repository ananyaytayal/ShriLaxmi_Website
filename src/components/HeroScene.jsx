import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Float, MeshDistortMaterial } from '@react-three/drei'

function CNCPart({position,rotation,scale=1,color='#2a5f8f',speed=1}){
  const mesh=useRef()
  useFrame((state)=>{mesh.current.rotation.y+=0.005*speed;mesh.current.rotation.x=Math.sin(state.clock.elapsedTime*0.3*speed)*0.1})
  return(<mesh ref={mesh} position={position} rotation={rotation} scale={scale}><cylinderGeometry args={[0.6,0.8,1.4,32]}/><meshStandardMaterial color={color} metalness={0.9} roughness={0.15}/></mesh>)
}

function GearRing({position,radius=1.2,speed=0.5}){
  const group=useRef()
  useFrame(()=>{group.current.rotation.z+=0.003*speed})
  const teeth=12
  return(<group ref={group} position={position}><mesh><torusGeometry args={[radius,0.08,8,48]}/><meshStandardMaterial color="#5ba3d9" metalness={0.95} roughness={0.1}/></mesh>{Array.from({length:teeth}).map((_,i)=>{const angle=(i/teeth)*Math.PI*2;return(<mesh key={i} position={[Math.cos(angle)*radius,Math.sin(angle)*radius,0]}><boxGeometry args={[0.15,0.25,0.08]}/><meshStandardMaterial color="#7ec8f0" metalness={0.9} roughness={0.1}/></mesh>)})}</group>)
}

function FloatingParticles(){
  const count=60
  const positions=new Float32Array(count*3)
  for(let i=0;i<count;i++){positions[i*3]=(Math.random()-0.5)*10;positions[i*3+1]=(Math.random()-0.5)*10;positions[i*3+2]=(Math.random()-0.5)*5}
  const ref=useRef()
  useFrame((state)=>{ref.current.rotation.y=state.clock.elapsedTime*0.02})
  return(<points ref={ref}><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions,3]}/></bufferGeometry><pointsMaterial size={0.04} color="#7ec8f0" transparent opacity={0.6}/></points>)
}

function MainSphere(){
  const mesh=useRef()
  useFrame((state)=>{mesh.current.rotation.y=state.clock.elapsedTime*0.08;mesh.current.rotation.x=state.clock.elapsedTime*0.04})
  return(<Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}><mesh ref={mesh} position={[0,0,0]}><icosahedronGeometry args={[1.1,2]}/><MeshDistortMaterial color="#1a3a5c" metalness={0.9} roughness={0.1} distort={0.15} speed={2}/></mesh></Float>)
}

export default function HeroScene(){
  return(<Canvas camera={{position:[0,0,6],fov:50}} style={{background:'transparent'}} gl={{antialias:true,alpha:true}}>
    <ambientLight intensity={0.3}/>
    <directionalLight position={[5,5,5]} intensity={1.2} color="#7ec8f0"/>
    <directionalLight position={[-5,-3,-5]} intensity={0.4} color="#2a5f8f"/>
    <pointLight position={[0,3,2]} intensity={1.5} color="#5ba3d9"/>
    <pointLight position={[3,-2,1]} intensity={0.8} color="#c9a84c"/>
    <FloatingParticles/><MainSphere/>
    <CNCPart position={[-2.5,0.5,-1]} rotation={[0.2,0,0]} scale={0.7} color="#2a5f8f" speed={0.8}/>
    <CNCPart position={[2.5,-0.5,-1]} rotation={[-0.2,0,0]} scale={0.6} color="#1a3a5c" speed={1.2}/>
    <CNCPart position={[0,2.2,-2]} rotation={[0,0.3,0]} scale={0.5} color="#4a8ab5" speed={0.6}/>
    <GearRing position={[-1.8,-1.5,-1]} radius={0.8} speed={0.7}/>
    <GearRing position={[2,1.5,-1.5]} radius={0.6} speed={-0.5}/>
    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} maxPolarAngle={Math.PI/1.8} minPolarAngle={Math.PI/3}/>
  </Canvas>)
}