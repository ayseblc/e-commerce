
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useHistory } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import api from "../api/axios";
import { fetchRoles } from "../store/client/clientThunks";

function SignupPage() {
  const history = useHistory();
  const dispatch = useDispatch();

  
  const roles = useSelector((state) => state.client.roles);

  const [loading, setLoading] = useState(false);
  const [rolesLoading, setRolesLoading] = useState(true);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    setError,
    formState: { errors },
  } = useForm({
    defaultValues: {
      role_id: "3",
    },
  });

  const selectedRole = watch("role_id");
  const password = watch("password");

  
  useEffect(() => {
    dispatch(fetchRoles())
      .then((loadedRoles) => {
        if (loadedRoles.length > 0) {
          setValue("role_id", "3", {
            shouldValidate: true,
          });
        }
      })
      .catch(() => {
        setError("root", {
          message: "Die Rollen konnten nicht geladen werden.",
        });
      })
      .finally(() => {
        setRolesLoading(false);
      });
  }, [dispatch, setValue, setError]);

  const isStore =
    roles.find(
      (role) => role.id === Number(selectedRole)
    )?.code === "store";

  
  const isValidTurkishIBAN = (value) => {
    const iban = value.replace(/\s/g, "").toUpperCase();

    if (!/^TR\d{24}$/.test(iban)) return false;

    const rearranged = iban.slice(4) + iban.slice(0, 4);

    const numeric = rearranged
      .split("")
      .map((char) =>
        /[A-Z]/.test(char)
          ? String(char.charCodeAt(0) - 55)
          : char
      )
      .join("");

    let remainder = 0;

    for (const digit of numeric) {
      remainder = (remainder * 10 + Number(digit)) % 97;
    }

    return remainder === 1;
  };

  
  const onSubmit = async (data) => {
    setLoading(true);

    const selectedRoleData = roles.find(
      (role) => role.id === Number(data.role_id)
    );

    if (!selectedRoleData) {
      setError("root", {
        message: "Bitte wähle eine gültige Rolle aus.",
      });
      setLoading(false);
      return;
    }

    
    const payload = {
      name: data.name.trim(),
      email: data.email.trim(),
      password: data.password,
      role_id: Number(data.role_id),
    };

    
    if (selectedRoleData.code === "store") {
      payload.store = {
        name: data.store_name.trim(),
        phone: data.phone.replace(/[\s()-]/g, ""),
        tax_no: data.tax_no.trim(),
        bank_account: data.bank_account
          .replace(/\s/g, "")
          .toUpperCase(),
      };
    }

    try {
      await api.post("/signup", payload);

      alert(
        "You need to click link in email to activate your account!"
      );

      if (history.length > 1) {
        history.goBack();
      } else {
        history.push("/");
      }
    } catch (error) {
      setError("root", {
        message:
          error.response?.data?.message ||
          "Registrierung fehlgeschlagen. Bitte versuche es erneut.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-[520px]">

        <h1 className="mb-2 text-center text-3xl font-bold">
          Create Account
        </h1>

        <p className="mb-8 text-center text-gray-500">
          Create your account to get started.
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-5"
        >

          {/* Name */}
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="font-medium">
              Name
            </label>

            <input
              id="name"
              type="text"
              placeholder="Your name"
              className="rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#23A6F0]"
              {...register("name", {
                required: "Name ist erforderlich.",
                minLength: {
                  value: 3,
                  message: "Der Name muss mindestens 3 Zeichen haben.",
                },
              })}
            />

            {errors.name && (
              <p className="text-sm text-red-500">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="font-medium">
              Email
            </label>

            <input
              id="email"
              type="email"
              placeholder="your@email.com"
              className="rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#23A6F0]"
              {...register("email", {
                required: "E-Mail ist erforderlich.",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Bitte gib eine gültige E-Mail ein.",
                },
              })}
            />

            {errors.email && (
              <p className="text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="font-medium">
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="Password"
              className="rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#23A6F0]"
              {...register("password", {
                required: "Passwort ist erforderlich.",
                minLength: {
                  value: 8,
                  message: "Mindestens 8 Zeichen erforderlich.",
                },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
                  message:
                    "Benötigt Groß- und Kleinbuchstaben, eine Zahl und ein Sonderzeichen.",
                },
              })}
            />

            {errors.password && (
              <p className="text-sm text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="flex flex-col gap-2">
            <label htmlFor="confirmPassword" className="font-medium">
              Confirm Password
            </label>

            <input
              id="confirmPassword"
              type="password"
              placeholder="Confirm password"
              className="rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#23A6F0]"
              {...register("confirmPassword", {
                required: "Bitte bestätige dein Passwort.",
                validate: (value) =>
                  value === password ||
                  "Die Passwörter stimmen nicht überein.",
              })}
            />

            {errors.confirmPassword && (
              <p className="text-sm text-red-500">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Account Type */}
          <div className="flex flex-col gap-2">
            <label htmlFor="role_id" className="font-medium">
              Account Type
            </label>

            <select
              id="role_id"
              disabled={rolesLoading || roles.length === 0}
              className="rounded border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#23A6F0] disabled:opacity-50"
              {...register("role_id", {
                required: "Bitte wähle eine Rolle aus.",
              })}
            >
              {rolesLoading ? (
                <option value="3">Loading...</option>
              ) : (
                roles.map((role) => (
                  <option
                    key={role.id}
                    value={String(role.id)}
                  >
                    {role.code === "customer"
                      ? "Customer"
                      : role.code === "admin"
                      ? "Admin"
                      : role.code === "store"
                      ? "Store"
                      : role.name}
                  </option>
                ))
              )}
            </select>
          </div>

          {/* Store Information */}
          {isStore && (
            <div className="flex flex-col gap-5 border-t border-gray-200 pt-5">
              <h2 className="text-xl font-semibold">
                Store Information
              </h2>

              {/* Store Name */}
              <div className="flex flex-col gap-2">
                <label htmlFor="store_name" className="font-medium">
                  Store Name
                </label>

                <input
                  id="store_name"
                  type="text"
                  placeholder="Store name"
                  className="rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#23A6F0]"
                  {...register("store_name", {
                    required: "Store-Name ist erforderlich.",
                    minLength: {
                      value: 3,
                      message: "Mindestens 3 Zeichen erforderlich.",
                    },
                  })}
                />

                {errors.store_name && (
                  <p className="text-sm text-red-500">
                    {errors.store_name.message}
                  </p>
                )}
              </div>

              {/* Store Phone */}
              <div className="flex flex-col gap-2">
                <label htmlFor="phone" className="font-medium">
                  Phone
                </label>

                <input
                  id="phone"
                  type="tel"
                  placeholder="05XXXXXXXXX"
                  className="rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#23A6F0]"
                  {...register("phone", {
                    required: "Telefonnummer ist erforderlich.",
                    validate: (value) =>
                      /^(05\d{9}|\+905\d{9}|905\d{9})$/.test(
                        value.replace(/[\s()-]/g, "")
                      ) ||
                      "Bitte gib eine gültige türkische Telefonnummer ein.",
                  })}
                />

                {errors.phone && (
                  <p className="text-sm text-red-500">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              {/* Tax Number */}
              <div className="flex flex-col gap-2">
                <label htmlFor="tax_no" className="font-medium">
                  Tax Number
                </label>

                <input
                  id="tax_no"
                  type="text"
                  placeholder="T1234V123456"
                  className="rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#23A6F0]"
                  {...register("tax_no", {
                    required: "Tax Number ist erforderlich.",
                    pattern: {
                      value: /^T\d{4}V\d{6}$/,
                      message: "Format: TXXXXVXXXXXX",
                    },
                  })}
                />

                {errors.tax_no && (
                  <p className="text-sm text-red-500">
                    {errors.tax_no.message}
                  </p>
                )}
              </div>

              {/* Bank Account */}
              <div className="flex flex-col gap-2">
                <label htmlFor="bank_account" className="font-medium">
                  Bank Account (IBAN)
                </label>

                <input
                  id="bank_account"
                  type="text"
                  placeholder="TR..."
                  className="rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#23A6F0]"
                  {...register("bank_account", {
                    required: "IBAN ist erforderlich.",
                    validate: (value) =>
                      isValidTurkishIBAN(value) ||
                      "Bitte gib eine gültige türkische IBAN ein.",
                  })}
                />

                {errors.bank_account && (
                  <p className="text-sm text-red-500">
                    {errors.bank_account.message}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* API Error */}
          {errors.root && (
            <p className="rounded bg-red-50 p-3 text-sm text-red-600">
              {errors.root.message}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading || rolesLoading || roles.length === 0}
            className="flex items-center justify-center gap-2 rounded bg-[#23A6F0] px-6 py-4 font-semibold text-white transition hover:bg-[#168bd0] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Creating account...
              </>
            ) : (
              "Sign Up"
            )}
          </button>

        </form>
      </div>
    </div>
  );
}

export default SignupPage;
