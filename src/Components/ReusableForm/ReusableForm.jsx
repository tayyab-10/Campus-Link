// import { Button, Form } from "antd";
// import ReusableInput from "../ReusableInput/ReusableInput";
// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import { createValidationSchema } from "../../Utils/ValidationFunctions";
// import { Link } from "react-router-dom";

// const ReusableForm = ({
//   inputs,
//   formTitle,
//   butttonTxt,
//   onSubmit,
//   extraInputs,
// }) => {
//   const validateScheme = createValidationSchema(inputs);
//   const {
//     register,
//     handleSubmit,
//     control,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(validateScheme),
//   });

//   return (
//     <div className="flex flex-col items-center justify-center  w-full p-4">
//       <h1 className="xl:text-4xl lg:text-3xl md:text-3xl text-2xl my-4 font-semibold">{formTitle}</h1>
//       <Form className="w-full">
//         {inputs.map((input) => (
//           <ReusableInput
//             input={input}
//             register={register}
//             control={control}
//             errors={errors}
//             key={input.name}
//           />
//         ))}
//         {extraInputs && <div className="my-2">{extraInputs}</div>}
//       </Form>
//       <Form.Item>
//         <Button
//           type="primary"
//           className=" p-6 px-10"
//           onClick={handleSubmit(onSubmit)}
//         >
//           {butttonTxt ? butttonTxt : "Submit"}
//         </Button>
//       </Form.Item>
//     </div>
//   );
// };

// export default ReusableForm;
import { Button, Form } from "antd";
import { useForm } from "antd/lib/form/Form";
import ReusableInput from "../ReusableInput/ReusableInput";

const ReusableForm = ({
  inputs,
  formTitle,
  buttonTxt,
  onSubmit,
  extraInputs,
}) => {
  const [form] = useForm();

  const handleFormSubmit = (values) => {
    onSubmit(values);
  };

  console.log(buttonTxt);

  return (
    <div className="flex flex-col items-center justify-center w-full p-4">
      <h1 className="xl:text-4xl lg:text-3xl md:text-3xl text-2xl my-4 font-semibold">
        {formTitle}
      </h1>
      <Form
        form={form}
        onFinish={handleFormSubmit}
        layout="vertical"
        className="w-full"
      >
        {inputs.map((input) => (
          <ReusableInput
            key={input.name}
            input={input}
            errors={form.getFieldsError()}
          />
        ))}
        {extraInputs && <div className="my-2">{extraInputs}</div>}
        <Form.Item>
           <div className="flex justify-center">
             <Button
               className="w-1/2 justify-center"
               type="primary"
               htmlType="submit"
             >
               {buttonTxt ? buttonTxt : "Submit"}
             </Button>
           </div>
         </Form.Item>


      </Form>
    </div>
  );
};

export default ReusableForm;
