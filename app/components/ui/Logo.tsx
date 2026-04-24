import Image from "next/image"

export default function Logo() {
  return (
    <div>
       
        <Image 
              src="/logo.svg"  
              alt="logo CashTracket" 
              width={400} 
              height={123} 
        />
        
    </div>
  )
}


