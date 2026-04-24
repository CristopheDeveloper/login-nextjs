import type  {Metadata} from 'next'
import RegisterForm from "@/app/components/auth/RegisterForm";
import Link from 'next/link';

export const metadata : Metadata = {
        title: "CashTrackr - Crear Cuenta",
        description: "page create account" 

}

export default function RegisterPage() {

    return (
        <>

            <h1 className="font-black text-6xl text-purple-950">Crea una cuena</h1>
            <p className="text-3xl font-bold">y controla tus <span className="text-amber-500">fianzas</span></p>
            
            <RegisterForm/>
            
            <nav className='mt-10 flex flex-col space-x-4'>
                <Link
                    href='/auth/login'
                    className='text-center text-gray-500'
                >
                ¿Ya tienes cuenta? Iniciar Sesión 
                </Link>
            </nav>
        </>
    );
}
