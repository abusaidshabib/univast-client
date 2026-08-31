import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { AiFillEdit } from "react-icons/ai";
import { toast } from "react-hot-toast";
import { AuthContext } from "../../../../../Context/UserContext";
import {
  useGetStudentByEmailQuery,
  useUpdateStudentMutation,
} from "../../../../../features/student/studentApi";
import { uploadImageToFirebase } from "../../../../../firebase/firebase.config";

const SProfileEditForm = () => {
  const { user, resetPassword } = useContext(AuthContext);
  const { data } = useGetStudentByEmailQuery(user?.email, { skip: !user?.email });
  const studentData = data?.data;
  const [updateStudent, { isLoading }] = useUpdateStudentMutation();
  const [editing, setEditing] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (!studentData) return;
    const present = studentData.personal?.address?.present_address || {};
    reset({
      firstname: studentData.personal?.firstName || "",
      lastname: studentData.personal?.lastName || "",
      marital: studentData.personal?.marital || "",
      mobile: studentData.personal?.mobile || "",
      "state-division": present.present_state_division || "",
      thana: present.present_thana || "",
      city: present.present_city || "",
      "zip-code": present.present_zip_code || "",
    });
  }, [studentData, reset]);

  const onSubmit = async (formData) => {
    try {
      let image = studentData?.personal?.image;
      const file = formData["profile-image"]?.[0];
      if (file) {
        image = await uploadImageToFirebase(file);
      }

      await updateStudent({
        email: studentData.personal.email,
        data: {
          personal: {
            firstName: formData.firstname,
            lastName: formData.lastname,
            marital: formData.marital,
            mobile: formData.mobile,
            image,
            address: {
              present_address: {
                present_state_division: formData["state-division"],
                present_thana: formData.thana,
                present_city: formData.city,
                present_zip_code: formData["zip-code"],
              },
            },
          },
        },
      }).unwrap();

      toast.success("Profile updated");
      setEditing(false);
    } catch (error) {
      toast.error(error?.data?.message || error.message || "Update failed");
    }
  };

  const handleForgotPassword = () => {
    const email = studentData?.personal?.email || user?.email;
    if (!email) {
      toast.error("No email found for this account");
      return;
    }
    resetPassword(email)
      .then(() => toast.success("Password reset email sent. Check your inbox."))
      .catch((error) => toast.error(error.message));
  };

  const fieldClass = `w-full outline-none py-2 text-lg font-normal col-span-2 bg-transparent ${
    editing ? "border-b-2 border-blue-600" : ""
  }`;

  return (
    <form
      className="bg-white p-10 grid grid-cols-3 gap-10 rounded-lg"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="flex justify-between items-center text-gray-900 col-span-3">
        <div>
          <p className="text-4xl font-semibold">Edit Profile</p>
        </div>
        <div>
          <AiFillEdit
            onClick={() => setEditing(!editing)}
            className={`text-2xl cursor-pointer ${editing ? "text-blue-600" : ""}`}
          />
        </div>
      </div>
      <p className="col-span-3 text-lg">
        If you forgot your password then click{" "}
        <button
          type="button"
          onClick={handleForgotPassword}
          className="text-blue-600 underline font-bold"
        >
          Forgot password
        </button>{" "}
        and check your email.
      </p>
      <div className="grid grid-cols-3 items-center border-b">
        <label className="text-lg col-span-1" htmlFor="firstname">
          First Name
        </label>
        <input
          className={fieldClass}
          type="text"
          disabled={!editing}
          {...register("firstname", { required: true })}
        />
      </div>

      <div className="grid grid-cols-3 items-center border-b">
        <label className="text-lg col-span-1" htmlFor="lastname">
          Last Name
        </label>
        <input
          className={fieldClass}
          type="text"
          disabled={!editing}
          {...register("lastname", { required: true })}
        />
      </div>

      <div className="grid grid-cols-3 items-center border-b">
        <label className="text-lg col-span-1" htmlFor="marital">
          Marital Status
        </label>
        <input
          className={fieldClass}
          type="text"
          disabled={!editing}
          {...register("marital")}
        />
      </div>
      <div className="grid grid-cols-3 items-center border-b">
        <label className="text-lg col-span-1" htmlFor="email">
          Email
        </label>
        <input
          className="w-full outline-none py-2 text-lg font-normal col-span-2 bg-transparent"
          type="text"
          disabled
          value={studentData?.personal?.email || ""}
          readOnly
        />
      </div>
      <div className="grid grid-cols-3 items-center border-b">
        <label className="text-lg col-span-1" htmlFor="mobile">
          Mobile Number
        </label>
        <input
          className={fieldClass}
          type="text"
          disabled={!editing}
          {...register("mobile")}
        />
      </div>
      <div className="grid grid-cols-3 items-center border-b">
        <label className="text-lg col-span-1" htmlFor="profile-image">
          Profile Image
        </label>
        <input
          className={fieldClass}
          type="file"
          accept="image/*"
          disabled={!editing}
          {...register("profile-image")}
        />
      </div>
      <p className="col-span-3 text-2xl underline">Present Address</p>
      <div className="grid grid-cols-3 items-center border-b">
        <label className="text-lg col-span-1" htmlFor="state-division">
          Division
        </label>
        <input
          className={fieldClass}
          type="text"
          disabled={!editing}
          {...register("state-division")}
        />
      </div>
      <div className="grid grid-cols-3 items-center border-b">
        <label className="text-lg col-span-1" htmlFor="thana">
          Thana
        </label>
        <input
          className={fieldClass}
          type="text"
          disabled={!editing}
          {...register("thana")}
        />
      </div>
      <div className="grid grid-cols-3 items-center border-b">
        <label className="text-lg col-span-1" htmlFor="city">
          City
        </label>
        <input
          className={fieldClass}
          type="text"
          disabled={!editing}
          {...register("city")}
        />
      </div>
      <div className="grid grid-cols-3 items-center border-b">
        <label className="text-lg col-span-1" htmlFor="zip-code">
          Zip Code
        </label>
        <input
          className={fieldClass}
          type="text"
          disabled={!editing}
          {...register("zip-code")}
        />
      </div>
      {editing && (
        <input
          className="py-3 bg-gray-900 rounded-md text-white uppercase tracking-widest text-lg cursor-pointer disabled:opacity-60"
          type="submit"
          disabled={isLoading}
          value={isLoading ? "Saving..." : "Save"}
        />
      )}
      {errors.firstname && (
        <p className="col-span-3 text-red-600">First name is required.</p>
      )}
    </form>
  );
};

export default SProfileEditForm;
