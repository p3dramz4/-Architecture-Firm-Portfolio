import type { FC } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

interface ContactFormInputs {
  name: string;
  email: string;
  message: string;
}

const schema = yup.object().shape({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  message: yup
    .string()
    .min(10, "Message must be at least 10 characters")
    .required("Message is required"),
});

const Contact: FC = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm<ContactFormInputs>({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: ContactFormInputs) => {
    console.log(data);
    reset();
  };

  return (
    <div className="bg-zinc-200 min-h-[90vh] pt-30 px-3 sm:px-0">
      <section className="max-w-xl mx-auto  space-y-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-zinc-700">
          Contact Us
        </h2>

        {isSubmitSuccessful && (
          <div className="bg-green-100 border border-green-400 text-green-700 p-3 rounded">
            Your message has been sent successfully!
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block font-medium mb-1 text-zinc-700">Name</label>
            <input
              {...register("name")}
              className="w-full border border-gray-400 px-4 py-2 rounded-lg text-zinc-700"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block font-medium mb-1 text-zinc-700">
              Email
            </label>
            <input
              {...register("email")}
              className="w-full border border-gray-400 px-4 py-2 rounded-lg text-zinc-700"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="block font-medium mb-1 text-zinc-700">
              Message
            </label>
            <textarea
              {...register("message")}
              className="w-full border border-gray-400 px-4 py-2 rounded-lg h-32 resize-none text-zinc-700"
            />
            {errors.message && (
              <p className="text-red-500 text-sm mt-1">
                {errors.message.message}
              </p>
            )}
          </div>
          <button
            type="submit"
            className="bg-black/50 text-white px-4 py-2 rounded-lg text-xs hover:bg-black/70 cursor-pointer">
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
};

export default Contact;
