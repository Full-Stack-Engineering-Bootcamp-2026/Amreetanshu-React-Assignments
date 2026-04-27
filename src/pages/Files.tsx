import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { User } from "lucide-react"

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"

import { Label } from "@/components/ui/label"




const schema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  accountType: z.enum(["personal", "business"]),
  limit: z.string().min(1, "Select limit"),
  message: z.string().min(5, "Message too short"),

  terms: z.boolean().refine((val) => val === true, {
    message: "You must accept terms and conditions",
  }),
})

type FormData = z.infer<typeof schema>

export default function FormsPage() {
  const {
    register,
    handleSubmit,
   
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = (data: FormData) => {
    console.log(data)
  }
const [selectedOptions, setSelectedOptions] = useState<string[]>([])
const [limit, setLimit] = useState("")


const handleSelect = (value: string) => {
  setSelectedOptions((prev) =>
    prev.includes(value)
      ? prev.filter((item) => item !== value)
      : [...prev, value]
  )
}


  return (
    <div className="p-6">
      <div className="bg-white dark:bg-[#13171e] rounded-lg shadow p-6 space-y-6">

        <h2 className="text-xl font-semibold">Elements</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

        <div>
 <div className="space-y-2">
  <Label>Name</Label>

  <div className="relative">

    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />

    
    <Input
      placeholder="Baby Driver"
      {...register("name")}
      className="pl-10"
    />
  </div>
</div>

  
  {errors.name && (
    <p className="text-red-500 text-sm">{errors.name.message}</p>
  )}
</div>

          
          <div>
            <Label>Account Type</Label>
            <div className="flex gap-4 mt-2">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="personal"
                  {...register("accountType")}
                />
                Personal
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="business"
                  {...register("accountType")}
                />
                Business
              </label>
            </div>
            {errors.accountType && (
              <p className="text-red-500 text-sm">
                {errors.accountType.message}
              </p>
            )}
          </div>

          
          <div>
  <Label>Requested Limit</Label>

  <Accordion type="single" collapsible className="mt-2">

    <AccordionItem value="limit" className="border rounded-md">

      
      <AccordionTrigger className="px-3 py-2 text-sm">
        {limit ? `$${limit}` : "Select limit"}
      </AccordionTrigger>

      
      <AccordionContent className="p-3 space-y-2">

        {["1000", "5000", "10000"].map((item) => (
          <label key={item} className="flex items-center gap-2 cursor-pointer">

            <input
              type="radio"
              name="limit"
              value={item}
              checked={limit === item}
              onChange={() => setLimit(item)}
            />

            <span>${item}</span>

          </label>
        ))}

      </AccordionContent>

    </AccordionItem>

  </Accordion>
</div>

          
         <div>
  <Label>Multiselect</Label>

  <Accordion type="single" collapsible className="mt-2">

    <AccordionItem value="multi" className="border rounded-md">

      
      <AccordionTrigger className="px-3 py-2 text-sm">
        {selectedOptions.length > 0
          ? selectedOptions.join(", ")
          : "Select options"}
      </AccordionTrigger>


      <AccordionContent className="p-3 space-y-2">

        {["Option 1", "Option 2", "Option 3", "Option 4"].map((option) => (
          <label key={option} className="flex items-center gap-2 cursor-pointer">

            <input
              type="checkbox"
              checked={selectedOptions.includes(option)}
              onChange={() => handleSelect(option)}
            />

            <span>{option}</span>

          </label>
        ))}

      </AccordionContent>

    </AccordionItem>

  </Accordion>
</div>

          <div className="space-y-2">
            <Label>Message</Label>
            <textarea
              {...register("message")}
              placeholder="Enter some long form content..."
              className="w-full border rounded p-2 bg-transparent"
            />
            {errors.message && (
              <p className="text-red-500 text-sm">
                {errors.message.message}
              </p>
            )}
          </div>

          <div className="flex items-start gap-2">

  <input
    type="checkbox"
    {...register("terms")}
    className="mt-1 accent-purple-600"
  />

  <label className="text-sm text-gray-700 dark:text-gray-300">
    I agree to the Terms & Conditions
   
  </label>

</div>


<div className="space-y-4">

  <h3 className="text-lg font-semibold">Icons</h3>

  
  <div className="space-y-2">
    <Label>Icon left</Label>

    <div className="relative">
      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <Input placeholder="Jane Doe" className="pl-10" />
    </div>
  </div>

  
  <div className="space-y-2">
    <Label>Icon right</Label>

    <div className="relative">
      <Input placeholder="Jane Doe" className="pr-10" />
      <User className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
    </div>
  </div>

</div>


<div className="space-y-4">

  <h3 className="text-lg font-semibold">Buttons</h3>

  
  <div className="space-y-2">
    <Label>Button left</Label>

    <div className="flex">
      <Button className="rounded-r-none bg-gradient-to-r from-purple-600 to-purple-500">
        Click
      </Button>

      <Input
        placeholder="Jane Doe"
        className="rounded-l-none"
      />
    </div>
  </div>

  
  <div className="space-y-2">
    <Label>Button right</Label>

    <div className="flex">
      <Input
        placeholder="Jane Doe"
        className="rounded-r-none"
      />

      <Button className="rounded-l-none bg-gradient-to-r from-purple-600 to-purple-500">
        Click
      </Button>
    </div>
  </div>

</div>

{errors.terms && (
  <p className="text-red-500 text-sm">
    {errors.terms.message}
  </p>
)}

          
          <Button type="submit" className="w-full bg-purple-500">
            Submit
          </Button>

        </form>
      </div>
    </div>
  )
}