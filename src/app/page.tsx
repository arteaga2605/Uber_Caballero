import { UserAuthForm } from '@/components/auth/user-auth-form';
import { Truck } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="flex h-screen w-screen flex-col items-center justify-center bg-background p-4">
      <div className="flex flex-col items-center space-y-4">
        <div className="flex items-center space-x-2">
          <Truck className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold text-primary">FreightLink</h1>
        </div>
        <p className="text-muted-foreground">
          La forma inteligente de gestionar su carga.
        </p>
      </div>
      <div className="mt-8 w-full max-w-sm">
        <UserAuthForm />
      </div>
      <p className="mt-8 px-8 text-center text-sm text-muted-foreground">
        Al hacer clic en continuar, aceptas nuestros{' '}
        <a
          href="#"
          className="underline underline-offset-4 hover:text-primary"
        >
          Términos de Servicio
        </a>{' '}
        y{' '}
        <a
          href="#"
          className="underline underline-offset-4 hover:text-primary"
        >
          Política de Privacidad
        </a>
        .
      </p>
    </div>
  );
}
