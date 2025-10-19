'use client';

import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAuth, useFirestore } from '@/firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { setDoc, doc, serverTimestamp } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';


interface UserAuthFormProps extends React.HTMLAttributes<HTMLDivElement> {
  mode: 'login' | 'register';
}

const loginSchema = z.object({
  email: z.string().email('Introduce un correo electrónico válido.'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres.'),
});

const registerSchema = loginSchema.extend({
  role: z.enum(['client', 'driver'], {
    required_error: 'Debes seleccionar un tipo de cuenta.',
  }),
  name: z.string().min(2, 'El nombre es requerido.'),
});

type FormSchema = z.infer<typeof loginSchema> | z.infer<typeof registerSchema>;

export function UserAuthForm({ className, mode, ...props }: UserAuthFormProps) {
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(false);

  const formSchema = mode === 'login' ? loginSchema : registerSchema;

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    reset,
  } = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
      ...(mode === 'register' && { name: '', role: 'client' }),
    },
  });

  // Reset form when mode changes
  React.useEffect(() => {
    reset();
  }, [mode, reset]);

  const role = mode === 'register' ? watch('role' as 'role') : undefined;

  const onSubmit = async (data: FormSchema) => {
    setIsLoading(true);
    try {
      if (mode === 'register' && 'role' in data && 'name' in data) {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          data.email,
          data.password
        );
        const user = userCredential.user;
        const userDocRef = doc(firestore, 'users', user.uid);
        
        const newUserProfile = {
            id: user.uid,
            userType: data.role,
            firstName: data.name.split(' ')[0] || '',
            lastName: data.name.split(' ').slice(1).join(' ') || '',
            email: user.email,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
            phoneNumber: '',
            companyName: '',
            rating: 0,
            reviews: 0,
        };

        // Save user profile to Firestore
        await setDoc(userDocRef, newUserProfile)
         .catch((error) => {
            errorEmitter.emit(
              'permission-error',
              new FirestorePermissionError({
                path: userDocRef.path,
                operation: 'create',
                requestResourceData: newUserProfile
              })
            );
            // Re-throw to be caught by the outer try-catch
            throw error;
         });
        
      } else {
        await signInWithEmailAndPassword(auth, data.email, data.password);
      }
      router.push('/dashboard');
    } catch (error: any) {
      console.error('Authentication error:', error);
      toast({
        variant: 'destructive',
        title: 'Error de autenticación',
        description:
          error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential'
            ? 'Correo electrónico o contraseña incorrectos.'
            : error.code === 'auth/email-already-in-use'
            ? 'Este correo electrónico ya está registrado.'
            : 'Ocurrió un error. Por favor, inténtalo de nuevo.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn('grid gap-6', className)} {...props}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid gap-4">
          {mode === 'register' && (
             <div className="grid gap-2">
                <Label htmlFor="name">Nombre Completo</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  disabled={isLoading}
                  {...register('name')}
                />
                {errors.name && (
                  <p className="px-1 text-xs text-destructive">
                    {(errors as any).name.message}
                  </p>
                )}
             </div>
          )}
          <div className="grid gap-2">
            <Label htmlFor="email">Correo Electrónico</Label>
            <Input
              id="email"
              type="email"
              placeholder="nombre@ejemplo.com"
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect="off"
              disabled={isLoading}
              {...register('email')}
            />
            {errors.email && (
              <p className="px-1 text-xs text-destructive">
                {errors.email.message}
              </p>
            )}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Contraseña</Label>
            <Input
              id="password"
              type="password"
              disabled={isLoading}
              {...register('password')}
            />
            {errors.password && (
              <p className="px-1 text-xs text-destructive">
                {errors.password.message}
              </p>
            )}
          </div>
          {mode === 'register' && (
            <div className="grid gap-2">
              <Label>Tipo de Cuenta</Label>
              <RadioGroup
                defaultValue={role}
                onValueChange={(value) => setValue('role', value as 'client' | 'driver')}
                className="grid grid-cols-2 gap-4"
                disabled={isLoading}
              >
                <div>
                  <RadioGroupItem value="client" id="client" className="peer sr-only" />
                  <Label
                    htmlFor="client"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                  >
                    Cliente
                  </Label>
                </div>
                <div>
                  <RadioGroupItem
                    value="driver"
                    id="driver"
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor="driver"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                  >
                    Conductor
                  </Label>
                </div>
              </RadioGroup>
              {errors.role && (
              <p className="px-1 text-xs text-destructive">
                {(errors as any).role.message}
              </p>
            )}
            </div>
          )}
          <Button disabled={isLoading} className="w-full">
            {isLoading && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}
            {mode === 'login' ? 'Iniciar Sesión' : 'Registrarse'}
          </Button>
        </div>
      </form>
    </div>
  );
}
