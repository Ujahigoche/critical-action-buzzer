import { Impact, panicSchema, Urgency } from "@/lib/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";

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

import { Categories } from "@/lib/schemas";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

export default function PanicForm() {
  // 1. Define your form.
  const form = useForm<z.infer<typeof panicSchema>>({
    resolver: zodResolver(panicSchema),
    defaultValues: {
      category: undefined,
      accountNumber: "",
      impact: undefined,
      description: "",
      urgency: undefined,
    },
  });

  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof panicSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.

    console.log(values);
    alert(JSON.stringify(values, null, 2));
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
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem className="col-span-2 sm:col-span-1">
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
                  {Categories.map((x, index) => (
                    <SelectItem key={index} value={x}>
                      {x}{" "}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Account Number */}
        <FormField
          control={form.control}
          name="accountNumber"
          render={({ field }) => (
            <FormItem className="col-span-2 sm:col-span-1">
              <FormLabel className="font-semibold text-black">
                Customer's Acount Number
              </FormLabel>
              <FormControl>
                <Input
                  className="border-input-ring"
                  placeholder="1234567890"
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
                  {Impact.map((x, index) => (
                    <SelectItem key={index} value={x}>
                      {x}{" "}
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
                  {Urgency.map((x, index) => (
                    <SelectItem key={index} value={x}>
                      {x}{" "}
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
            // isLoading={true}
          >
            Submit
          </SubmitButton>
        </div>
      </form>
    </Form>
  );
}

// import { panicSchema, Categories, Impact, Urgency } from "@/lib/schemas";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useForm } from "react-hook-form";
// import type { z } from "zod";

// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { SubmitButton } from "./SubmitButton";

// export default function PanicForm() {
//   const form = useForm<z.infer<typeof panicSchema>>({
//     resolver: zodResolver(panicSchema),
//     defaultValues: {
//       category: undefined,
//       impact: undefined,
//       urgency: undefined,
//       accountNumber: "",
//       description: "",
//     },
//   });

//   async function onSubmit(values: z.infer<typeof panicSchema>) {
//     console.log("submitted:", values);
//     alert(JSON.stringify(values, null, 2));
//   }

//   return (
//     <Form {...form}>
//       <form
//         onSubmit={form.handleSubmit(onSubmit)}
//         className="
//           grid
//           grid-cols-1
//           md:grid-cols-2
//           gap-x-6
//           gap-y-8
//           font-poppins
//         "
//       >
//         {/* Category */}
//         <FormField
//           control={form.control}
//           name="category"
//           render={({ field }) => (
//             <FormItem className="col-span-1">
//               <FormLabel>Category of Issue</FormLabel>
//               <FormControl>
//                 <Select
//                   onValueChange={field.onChange}
//                   value={field.value}
//                 >
//                   <SelectTrigger className="w-full">
//                     <SelectValue placeholder="Select a category" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {Categories.map((cat) => (
//                       <SelectItem key={cat} value={cat}>
//                         {cat}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         {/* Impact */}
//         <FormField
//           control={form.control}
//           name="impact"
//           render={({ field }) => (
//             <FormItem className="col-span-1">
//               <FormLabel>Impact Level</FormLabel>
//               <FormControl>
//                 <Select
//                   onValueChange={field.onChange}
//                   value={field.value}
//                 >
//                   <SelectTrigger className="w-full">
//                     <SelectValue placeholder="Select impact" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {Impact.map((lvl) => (
//                       <SelectItem key={lvl} value={lvl}>
//                         {lvl}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         {/* Urgency */}
//         <FormField
//           control={form.control}
//           name="urgency"
//           render={({ field }) => (
//             <FormItem className="col-span-1">
//               <FormLabel>Urgency</FormLabel>
//               <FormControl>
//                 <Select
//                   onValueChange={field.onChange}
//                   value={field.value}
//                 >
//                   <SelectTrigger className="w-full">
//                     <SelectValue placeholder="Select urgency" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {Urgency.map((u) => (
//                       <SelectItem key={u} value={u}>
//                         {u}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         {/* Account Number */}
//         <FormField
//           control={form.control}
//           name="accountNumber"
//           render={({ field }) => (
//             <FormItem className="col-span-1">
//               <FormLabel>Account Number</FormLabel>
//               <FormControl>
//                 <Input
//                   placeholder="1234567890"
//                   {...field}
//                 />
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         {/* Description */}
//         <FormField
//           control={form.control}
//           name="description"
//           render={({ field }) => (
//             <FormItem className="col-span-1 md:col-span-2">
//               <FormLabel>Description</FormLabel>
//               <FormControl>
//                 <Textarea
//                   placeholder="Please describe the issue in detail…"
//                   {...field}
//                   rows={4}
//                 />
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         {/* Submit */}
//         <div className="col-span-1 md:col-span-2">
//           <SubmitButton
//             type="submit"
//             className="w-full h-12 text-base"
//           >
//             Submit
//           </SubmitButton>
//         </div>
//       </form>
//     </Form>
//   );
// }
