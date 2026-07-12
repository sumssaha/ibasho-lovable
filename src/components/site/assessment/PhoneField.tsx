import {
  defaultCountries,
  parseCountry,
  PhoneInput,
} from "react-international-phone";
import "react-international-phone/style.css";

// Wraps react-international-phone's PhoneInput but exposes the two values the
// backend expects separately: a dial `countryCode` like "+91" and the
// subscriber `phone` digits (no dial code). Internally PhoneInput works with
// the full E.164 value, so we split/join around it.
export function PhoneField({
  countryCode,
  phone,
  onCountryCodeChange,
  onPhoneChange,
  invalid,
  onBlur,
}: {
  countryCode: string;
  phone: string;
  onCountryCodeChange: (code: string) => void;
  onPhoneChange: (value: string) => void;
  invalid?: boolean;
  onBlur?: () => void;
}) {
  const dialCode = countryCode || "+91";
  // Recombine into the full value PhoneInput expects.
  const fullValue = phone ? `${dialCode}${phone}` : dialCode;
  const countries = defaultCountries.filter((country) => {
    const { iso2 } = parseCountry(country);
    return ["in", "us"].includes(iso2);
  });
  return (
    <PhoneInput
      defaultCountry="in"
      value={fullValue}
      onChange={(value, meta) => {
        const newDialCode = meta?.country?.dialCode
          ? `+${meta.country.dialCode}`
          : dialCode;
        if (newDialCode !== countryCode) {
          onCountryCodeChange(newDialCode);
        }
        // Strip the dial code so we store only the subscriber number.
        const subscriber = value.startsWith(newDialCode)
          ? value.slice(newDialCode.length)
          : value.replace(/^\+/, "");
        onPhoneChange(subscriber.replace(/\D/g, ""));
      }}
      countries={countries}
      inputProps={{ autoComplete: "tel", onBlur }}
      className={`flex h-10 w-full rounded-md border bg-background focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50 ${
        invalid ? "border-destructive" : "border-input"
      }`}
      countrySelectorStyleProps={{
        buttonStyle: { height: "100% " },
        buttonClassName: "h-full border-0 bg-transparent px-2",
      }}
      inputClassName="h-full w-full border-0 bg-transparent px-3 text-sm outline-none"
      inputStyle={{ border: "0", background: "transparent" }}
    />
  );
}
