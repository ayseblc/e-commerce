
import { useEffect, useState } from "react";
import { Link, useHistory } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import {
  ChevronLeft,
  Plus,
  Pencil,
  Trash2,
  MapPin,
  LoaderCircle,
} from "lucide-react";
import { toast } from "react-toastify";

import {
  fetchAddresses,
  createAddress,
  editAddress,
  removeAddress,
} from "../store/client/clientThunks";

const cities = [
  "istanbul",
  "ankara",
  "izmir",
  "bursa",
  "antalya",
  "adana",
  "yalova",
  "kocaeli",
  "sakarya",
  "eskisehir",
  "konya",
  "gaziantep",
  "mersin",
  "trabzon",
];

const emptyAddress = {
  title: "",
  name: "",
  surname: "",
  phone: "",
  city: "",
  district: "",
  neighborhood: "",
};

function CreateOrderPage() {
  const dispatch = useDispatch();
  const history = useHistory();

  const addressList = useSelector(
    (state) => state.client.addressList
  );

  const cart = useSelector(
    (state) => state.shoppingCart.cart
  ) || [];

  const selectedItems = cart.filter((item) => item.checked);

  const productsTotal = selectedItems.reduce(
    (total, item) =>
      total + Number(item.product.price || 0) * item.count,
    0
  );

  const shippingCost = 0;
  const grandTotal = productsTotal + shippingCost;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  const [shippingAddressId, setShippingAddressId] = useState("");
  const [billingAddressId, setBillingAddressId] = useState("");
  const [sameBillingAddress, setSameBillingAddress] = useState(true);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: emptyAddress,
  });

  useEffect(() => {
    const loadAddresses = async () => {
      try {
        await dispatch(fetchAddresses());
      } catch (error) {
        toast.error(
          error.response?.data?.message ||
          "Could not load addresses."
        );
      } finally {
        setLoading(false);
      }
    };

    loadAddresses();
  }, [dispatch]);

  const openNewAddressForm = () => {
    setEditingAddress(null);
    reset(emptyAddress);
    setFormOpen(true);
  };

  const openEditForm = (address) => {
    setEditingAddress(address);
    reset({
      title: address.title || "",
      name: address.name || "",
      surname: address.surname || "",
      phone: address.phone || "",
      city: address.city || "",
      district: address.district || "",
      neighborhood: address.neighborhood || "",
    });
    setFormOpen(true);
  };

  const onSubmit = async (data) => {
    setSaving(true);

    try {
      // Genau die erwarteten API-Felder übertragen
      const addressData = {
        title: data.title.trim(),
        name: data.name.trim(),
        surname: data.surname.trim(),
        phone: data.phone.trim(),
        city: data.city,
        district: data.district.trim(),
        neighborhood: data.neighborhood.trim(),
      };

      if (editingAddress) {
        await dispatch(
          editAddress({
            id: editingAddress.id,
            ...addressData,
          })
        );

        toast.success("Address updated successfully.");
      } else {
        await dispatch(createAddress(addressData));
        toast.success("Address added successfully.");
      }

      setFormOpen(false);
      setEditingAddress(null);
      reset(emptyAddress);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Could not save address."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (addressId) => {
    if (!window.confirm("Do you really want to delete this address?")) {
      return;
    }

    try {
      await dispatch(removeAddress(addressId));

      if (String(shippingAddressId) === String(addressId)) {
        setShippingAddressId("");
      }

      if (String(billingAddressId) === String(addressId)) {
        setBillingAddressId("");
      }

      toast.success("Address deleted.");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Could not delete address."
      );
    }
  };

  const handleContinue = () => {
    if (!shippingAddressId) {
      toast.error("Please select a shipping address.");
      return;
    }

    if (!sameBillingAddress && !billingAddressId) {
      toast.error("Please select a billing address.");
      return;
    }

    toast.info("Address step completed. Payment comes next.");
  };

  const AddressCard = ({
    address,
    selected,
    onSelect,
  }) => (
    <div
      className={`rounded-lg border p-4 transition ${
        selected
          ? "border-[#F28C28] bg-orange-50"
          : "border-[#E8E8E8] bg-white"
      }`}
    >
      <label className="flex cursor-pointer items-start gap-3">
        <input
          type="radio"
          checked={selected}
          onChange={onSelect}
          className="mt-1 h-4 w-4 accent-[#F28C28]"
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-[#252B42]">
              {address.title}
            </span>

            {selected && (
              <span className="rounded bg-orange-100 px-2 py-1 text-[10px] font-bold text-[#F28C28]">
                SELECTED
              </span>
            )}
          </div>

          <p className="mt-2 text-sm font-semibold text-[#252B42]">
            {address.name} {address.surname}
          </p>

          <p className="mt-1 text-xs text-[#737373]">
            {address.phone}
          </p>

          <p className="mt-2 text-xs leading-5 text-[#737373]">
            {address.neighborhood}, {address.district},{" "}
            {address.city}
          </p>
        </div>
      </label>

      <div className="mt-3 flex justify-end gap-3 border-t border-[#E8E8E8] pt-3">
        <button
          type="button"
          onClick={() => openEditForm(address)}
          className="flex items-center gap-1 text-xs font-bold text-[#23A6F0]"
        >
          <Pencil size={14} />
          Edit
        </button>

        <button
          type="button"
          onClick={() => handleDelete(address.id)}
          className="flex items-center gap-1 text-xs font-bold text-red-500"
        >
          <Trash2 size={14} />
          Delete
        </button>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-[#FAFAFA]">

      <div className="bg-white px-6 py-7 md:px-12">
        <div className="mx-auto max-w-[1200px]">
          <Link
            to="/cart"
            className="mb-4 flex w-fit items-center gap-2 text-sm font-bold text-[#23A6F0]"
          >
            <ChevronLeft size={18} />
            Back to Cart
          </Link>

          <h1 className="text-2xl font-bold text-[#252B42]">
            Create Order
          </h1>

          <p className="mt-2 text-sm text-[#737373]">
            Step 1 of 2 – Address Information
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-6 px-4 py-8 md:px-8 lg:grid-cols-[minmax(0,1fr)_320px]">

        <section className="flex flex-col gap-6">

          {/* Steps */}
          <div className="grid grid-cols-2 overflow-hidden rounded-lg bg-white">
            <div className="border-b-4 border-[#F28C28] p-4">
              <p className="text-sm font-bold text-[#F28C28]">
                1. Address Information
              </p>
            </div>

            <div className="border-b-4 border-[#E8E8E8] p-4">
              <p className="text-sm font-bold text-[#737373]">
                2. Payment Options
              </p>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="rounded-lg bg-white p-5">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#252B42]">
                  Shipping Address
                </h2>
                <p className="mt-1 text-xs text-[#737373]">
                  Select your delivery address.
                </p>
              </div>

              <MapPin className="text-[#F28C28]" />
            </div>

            {loading ? (
              <div className="flex justify-center py-8">
                <LoaderCircle className="animate-spin text-[#23A6F0]" />
              </div>
            ) : (
              <>
                {addressList.length > 0 ? (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {addressList.map((address) => (
                      <AddressCard
                        key={address.id}
                        address={address}
                        selected={
                          String(shippingAddressId) === String(address.id)
                        }
                        onSelect={() =>
                          setShippingAddressId(String(address.id))
                        }
                      />
                    ))}
                  </div>
                ) : (
                  <p className="rounded-lg bg-[#FAFAFA] p-5 text-sm text-[#737373]">
                    You haven't saved an address yet.
                  </p>
                )}
              </>
            )}

            <button
              type="button"
              onClick={openNewAddressForm}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-[#23A6F0] py-4 text-sm font-bold text-[#23A6F0] hover:bg-blue-50"
            >
              <Plus size={18} />
              Add Address
            </button>
          </div>

          {/* Billing Address */}
          <div className="rounded-lg bg-white p-5">
            <h2 className="mb-4 text-lg font-bold text-[#252B42]">
              Billing Address
            </h2>

            <label className="mb-5 flex cursor-pointer items-center gap-3 text-sm text-[#252B42]">
              <input
                type="checkbox"
                checked={sameBillingAddress}
                onChange={(event) =>
                  setSameBillingAddress(event.target.checked)
                }
                className="h-4 w-4 accent-[#23A6F0]"
              />
              My billing address is the same as my shipping address.
            </label>

            {!sameBillingAddress && (
              <div className="flex flex-col gap-3">
                {addressList.map((address) => (
                  <AddressCard
                    key={address.id}
                    address={address}
                    selected={
                      String(billingAddressId) === String(address.id)
                    }
                    onSelect={() =>
                      setBillingAddressId(String(address.id))
                    }
                  />
                ))}
              </div>
            )}
          </div>

          {/* Address Form */}
          {formOpen && (
            <div className="rounded-lg border border-[#E8E8E8] bg-white p-5">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-bold text-[#252B42]">
                  {editingAddress ? "Edit Address" : "Add New Address"}
                </h2>

                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="text-sm font-bold text-[#737373]"
                >
                  Cancel
                </button>
              </div>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                <FormField
                  label="Address Title"
                  name="title"
                  register={register}
                  errors={errors}
                  required
                />

                <FormField
                  label="Name"
                  name="name"
                  register={register}
                  errors={errors}
                  required
                />

                <FormField
                  label="Surname"
                  name="surname"
                  register={register}
                  errors={errors}
                  required
                />

                <FormField
                  label="Phone"
                  name="phone"
                  register={register}
                  errors={errors}
                  required
                />

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#252B42]">
                    City
                  </label>

                  <select
                    {...register("city", {
                      required: "Please select a city.",
                    })}
                    className="rounded border border-[#DDDDDD] px-3 py-3 text-sm outline-none focus:border-[#23A6F0]"
                  >
                    <option value="">Select City</option>

                    {cities.map((city) => (
                      <option key={city} value={city}>
                        {city.charAt(0).toUpperCase() + city.slice(1)}
                      </option>
                    ))}
                  </select>

                  {errors.city && (
                    <p className="text-xs text-red-500">
                      {errors.city.message}
                    </p>
                  )}
                </div>

                <FormField
                  label="District"
                  name="district"
                  register={register}
                  errors={errors}
                  required
                />

                <div className="flex flex-col gap-2 sm:col-span-2">
                  <label className="text-sm font-semibold text-[#252B42]">
                    Neighborhood / Address Details
                  </label>

                  <textarea
                    {...register("neighborhood", {
                      required: "Address details are required.",
                    })}
                    rows={4}
                    placeholder="Neighborhood, street, building and door details..."
                    className="resize-y rounded border border-[#DDDDDD] px-3 py-3 text-sm outline-none focus:border-[#23A6F0]"
                  />

                  {errors.neighborhood && (
                    <p className="text-xs text-red-500">
                      {errors.neighborhood.message}
                    </p>
                  )}
                </div>

                <div className="flex gap-3 sm:col-span-2">
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex-1 rounded bg-[#F28C28] px-5 py-3 text-sm font-bold text-white hover:bg-[#df7815] disabled:opacity-50"
                  >
                    {saving
                      ? "Saving..."
                      : editingAddress
                      ? "Update Address"
                      : "Save Address"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormOpen(false)}
                    className="rounded border border-[#DDDDDD] px-5 py-3 text-sm font-bold text-[#737373]"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          <button
            type="button"
            onClick={handleContinue}
            disabled={loading || !addressList.length}
            className="w-full rounded bg-[#F28C28] px-6 py-4 text-sm font-bold text-white hover:bg-[#df7815] disabled:opacity-50"
          >
            Save and Continue
          </button>

        </section>

        {/* Order Summary */}
        <aside className="rounded-lg bg-white p-5 lg:sticky lg:top-6">
          <h2 className="mb-5 text-lg font-bold text-[#252B42]">
            Order Summary
          </h2>

          <div className="flex justify-between border-b border-[#E8E8E8] py-3 text-sm">
            <span className="text-[#737373]">
              Products Total
            </span>
            <span className="font-bold text-[#252B42]">
              ${productsTotal.toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between border-b border-[#E8E8E8] py-3 text-sm">
            <span className="text-[#737373]">Shipping</span>
            <span className="font-bold text-[#23856D]">Free</span>
          </div>

          <div className="flex justify-between pt-5">
            <span className="font-bold text-[#252B42]">
              Grand Total
            </span>
            <span className="text-xl font-bold text-[#23856D]">
              ${grandTotal.toFixed(2)}
            </span>
          </div>

          <Link
            to="/cart"
            className="mt-5 block text-center text-sm font-bold text-[#23A6F0]"
          >
            Back to Cart
          </Link>
        </aside>

      </div>
    </main>
  );
}

function FormField({
  label,
  name,
  register,
  errors,
  required,
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-semibold text-[#252B42]">
        {label}
      </label>

      <input
        {...register(name, {
          required: required ? `${label} is required.` : false,
        })}
        className="rounded border border-[#DDDDDD] px-3 py-3 text-sm outline-none focus:border-[#23A6F0]"
      />

      {errors[name] && (
        <p className="text-xs text-red-500">
          {errors[name].message}
        </p>
      )}
    </div>
  );
}

export default CreateOrderPage;
