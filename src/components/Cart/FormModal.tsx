"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { type fromValues, fromSchema } from "@/types/quoteFrom";
import { FaWhatsapp } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import CartList from "./CartList";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitWhatsApp: (data: fromValues) => void;
  onSubmitEmail: (data: fromValues) => void;
  total?: number;
}

export default function FromModal({
  isOpen,
  onClose,
  onSubmitWhatsApp,
  onSubmitEmail,
  total,
}: QuoteModalProps) {
  const form = useForm<fromValues>({
    resolver: zodResolver(fromSchema),
    defaultValues: {
      fullName: "",
      documentNumber: "",
      email: "",
      phone: "",
      details: "",
    },
  });

  // const handleFormSubmit = (e: any) => {
  //   e.preventDefault();
  //   form.handleSubmit(() => {
  //     onSubmit(form.getValues());
  //     form.reset();
  //   });
  // };
  // const submit = (value: String) => {
  //   switch (value) {
  //     case "WhatsApp":

  // };

  const handleWhatsAppSubmit = form.handleSubmit((data) => {
    onSubmitWhatsApp(data);
    form.reset();
  });
  const handleEmailSubmit = form.handleSubmit((data) => {
    onSubmitEmail(data);
    form.reset();
  });
  return (
    <Dialog
      open={isOpen}
      onOpenChange={() => {
        onClose();
        form.reset();
      }}
    >
      <DialogContent className="xl:max-w-[1200px] lg:max-w-[900px] md:max-w-[750px] max-w-[75%] h-5/6 overflow-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-semibold">
              Cotizar Producto
            </DialogTitle>
          </div>
        </DialogHeader>
        <div className="grid md:grid-cols-2 grid-cols-1 gap-8 p-4">
          <div className="flex border-2 flex-grow w-full place-content-around">
            <Form {...form}>
              <form
                // onSubmit={handleFormSubmit}
                className="space-y-4 flex flex-col justify-between"
              >
                <div className="">
                  <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="">
                            Nombre Completo | Razón Social
                          </FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="documentNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>DNI | RUC</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input type="email" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Teléfono</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  {/* <FormField
              control={form.control}
              name="volume"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Volumen</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            /> */}
                  <FormField
                    control={form.control}
                    name="details"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Detalles sobre tu requerimiento</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Cantidad, formato..."
                            className="resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
                  <Button
                    type="submit"
                    className="w-full bg-green-500 hover:bg-azul-contrast flex items-center justify-center"
                    onClick={handleWhatsAppSubmit}
                  >
                    WhatsApp <FaWhatsapp className="" />
                  </Button>
                  <Button
                    type="submit"
                    className="w-full bg-red-500 hover:bg-azul-contrast flex items-center justify-center"
                    onClick={handleEmailSubmit}
                  >
                    Correo <IoMdMail className="" />
                  </Button>
                </div>
              </form>
            </Form>
          </div>
          <div className="flex flex-col justify-between">
            <div className="text-lg font-semibold text-center">
              Resumen de Compra
            </div>
            <div className="overflow-auto h-96">
              <CartList></CartList>
            </div>
            <div className="flex items-center justify-between text-lg font-semibold">
              <span>Total</span>
              <span>S/. {total && total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
