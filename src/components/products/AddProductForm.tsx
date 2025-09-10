'use client';

import { useActionState } from "react";
import { useFormStatus } from 'react-dom';
import { addProductByUrl } from '@/app/actions/product-actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { CircleCheck, CircleX, Loader2 } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Tracking...
        </>
      ) : (
        'Track Price'
      )}
    </Button>
  );
}

export default function AddProductForm() {
  const [state, formAction] = useActionState(addProductByUrl, { message: '', type: 'idle' });
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.type === 'success') {
      toast({
        title: "Success",
        description: state.message,
        className: 'bg-green-100 border-green-400 text-green-700',
        duration: 3000,
      });
      formRef.current?.reset();
    } else if (state.type === 'error') {
      toast({
        variant: 'destructive',
        title: "Error",
        description: state.message,
        duration: 3000,
      });
    }
  }, [state, toast]);

  return (
    <form ref={formRef} action={formAction} className="flex flex-col sm:flex-row items-center gap-2">
      <div className="w-full">
        <Input
          type="url"
          name="url"
          placeholder="https://www.amazon.com/dp/..."
          required
          className="text-base"
        />
      </div>
      <SubmitButton />
    </form>
  );
}
