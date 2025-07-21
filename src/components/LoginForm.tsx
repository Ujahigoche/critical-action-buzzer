import { loginSchema } from "@/lib/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { SubmitButton } from "./SubmitButton";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { PasswordInput } from "./ui/password-input";

import useLogin from "@/api/useLogin";
import useAuthStore from "@/stores/useAuthStore";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export default function LoginForm() {
  const navigate = useNavigate();

  // Get the setAuth function from your Zustand store
  const setAuth = useAuthStore((state) => state.setAuth);

  // Set up the login mutation with success and error handlers
  const { isPending, mutate: Login } = useLogin({
    onSuccess: (data) => {
      // This runs when the API call succeeds
      console.log("Login successful:", data);

      // Update your auth store with the response data
      // Assuming your LoginResponse has token and email fields
      setAuth(
        data.access_token,
        data.user_email,
        data.login_msg,
        data.expires_at
      );

      // Redirect to dashboard or protected route
      navigate("/"); // adjust route as needed
      toast.success("Login Successful");
    },
    onError: (error) => {
      // This runs when the API call fails
      console.error("Login failed:", JSON.stringify(error, null, 2));

      // You could show a toast notification here
      // or set form errors
      const errorMessage =
        error.response?.data.login_msg ||
        "Sorry, there has been an error on our end. Try again later";
      form.setError("root", { message: errorMessage });
    },
  });

  // 1. Define your form.
  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: z.infer<typeof loginSchema>) {
    // // Do something with the form values.
    // // ✅ This will be type-safe and validated.
    // alert(JSON.stringify(values, null, 2));

    // Trigger the login mutation with form data
    Login(values);
  }

  return (
    <Card className="w-[90%] max-w-xl px-8 py-6">
      <CardHeader>
        <CardTitle className="text-ecobank-sidebar text-3xl font-medium text-center">
          Critical Action Buzzer
        </CardTitle>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 ">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input placeholder="Email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <PasswordInput placeholder="Password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* Display any root-level errors (like login failures) */}
            {form.formState.errors.root && (
              <div className="text-destructive text-sm bg-red-200 p-3 rounded-sm">
                {form.formState.errors.root.message}
              </div>
            )}
            <SubmitButton
              type="submit"
              className="w-full h-12 text-base"
              isLoading={isPending}
              submittingText="Logging in ..."
            >
              Log In
            </SubmitButton>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
