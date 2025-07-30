import { panicSchema } from "@/lib/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SubmitButton } from "./SubmitButton";

import { CategoryOptions, ImpactOptions, UrgencyOptions } from "@/lib/schemas";

import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import type { PanicPayload, PanicPayloadWithEmail } from "@/lib/types";
import { useNavigate } from "react-router";
import useAuthStore from "@/stores/useAuthStore";
import usePanic from "@/api/usePanic";
import { toast } from "sonner";

export default function PanicForm() {
  const navigate = useNavigate();

  // Get the userEmail function from your Zustand store
  const user_email = useAuthStore((state) => state.user_email);
  // 1. Define your form.
  const form = useForm<PanicPayload>({
    resolver: zodResolver(panicSchema),
    defaultValues: {
      category: undefined,
      account_number: "",
      impact: undefined,
      description: "",
      urgency: undefined,
      sysaid_ticket: "",
    },
  });

  // Set up the login mutation with success and error handlers
  const { isPending, mutate: PanicSubmit } = usePanic({
    onSuccess: (data) => {
      // This runs when the API call succeeds
      console.log(JSON.stringify(data, null, 2));

      // Redirect to dashboard or protected route
      navigate("/"); // adjust route as needed
      toast.success(data.panic_report_msg);
    },
    onError: (error) => {
      // This runs when the API call fails
      console.error(JSON.stringify(error, null, 2));

      // You could show a toast notification here
      // or set form errors
      // const errorMessage =
      //   error.response?.data?.errorMessage ||
      //   "Sorry, there has been an error on our end. Try again later";

      toast.error("Sorry, there has been an error on our end. Try again later");
    },
  });

  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof panicSchema>) {
    const formSubmit: PanicPayloadWithEmail = {
      user_email: user_email!,
      ...values,
    };

    // alert(JSON.stringify(formSubmit, null, 2));

    PanicSubmit(formSubmit);
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="
        font-poppins
        grid
        grid-cols-1
        md:grid-cols-2
        gap-x-6
        gap-y-8
        "
      >
        {/*Category */}
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem className="col-span-2">
              <FormLabel className="font-semibold text-black">
                Category of Issue
              </FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full border-input-ring">
                    <SelectValue placeholder="Select a Category" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {CategoryOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Duration */}
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem className="col-span-2">
              <FormLabel className="font-semibold text-black">
                Duration of Issue Logged
              </FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full border-input-ring">
                    <SelectValue placeholder="48 Hours +" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="48">48 Hours</SelectItem>
                  <SelectItem value="72">72 Hours</SelectItem>
                  <SelectItem value="96">96 Hours</SelectItem>
                  <SelectItem value="120">120 Hours</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        {/* Ticket ID */}
          {/* Account Number */}
        <FormField
          control={form.control}
          name="account_number"
          render={({ field }) => (
            <FormItem className="col-span-2 sm:col-span-1">
              <FormLabel className="font-semibold text-black">
                Customer's Acount Number
              </FormLabel>
              <FormControl>
                <Input
                  className="border-input-ring"
                  placeholder="Input the customer's account number"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Impact */}
        <FormField
          control={form.control}
          name="impact"
          render={({ field }) => (
            <FormItem className="col-span-2 sm:col-span-1">
              <FormLabel className="font-semibold text-black">Impact</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full border-input-ring">
                    <SelectValue placeholder="Select an Impact" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {ImpactOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="sysaid_ticket"
          render={({ field }) => (
            <FormItem className="col-span-2 sm:col-span-1">
              <FormLabel className="font-semibold text-black">
                SysAid Ticket ID
              </FormLabel>
              <FormControl>
                <Input
                  className="border-input-ring"
                  placeholder="Input the SysAid Ticket"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="urgency"
          render={({ field }) => (
            <FormItem className="col-span-2 sm:col-span-1">
              <FormLabel className="font-semibold text-black">
                Urgency
              </FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full border-input-ring">
                    <SelectValue placeholder="Select an Urgency" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {UrgencyOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Description */}
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem className="col-span-2">
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Please describe the issue in detail…"
                  {...field}
                  rows={4}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="col-span-1 md:col-span-2 flex justify-center items-center">
          <SubmitButton
            type="submit"
            className=" h-[4.4rem]  w-52 text-base bg-input-ring"
            isLoading={isPending}
          >
            Submit
          </SubmitButton>
        </div>
      </form>
    </Form>
  );
}
