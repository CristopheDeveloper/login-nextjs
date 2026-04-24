
import ForgotPasswordForm from '@/app/components/auth/ForgotPasswordFomr';
import type  {Metadata} from 'next'


export const metadata : Metadata = {
        title: "CashTrackr - Recuperar Contraseña",
        description: "forgot password" 
}

export default function ForgotPasswordPage() {

    return (
        <>

            <h1 className="font-black text-6xl text-purple-950">¿Olvidaste tu contraseña?</h1>
            <p className="text-3xl font-bold">aquí puedes <span className="text-amber-500">restablecerla</span></p>
            
            <ForgotPasswordForm/>
        </>
    );
}
