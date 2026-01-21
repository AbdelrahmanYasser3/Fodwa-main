import * as React from "react";
import { ChevronDown, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { countries, Country } from "@/lib/countries";
import { cn } from "@/lib/utils";
import ReactCountryFlag from "react-country-flag";
import { t } from "i18next";

interface PhoneInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  value?: string;
  onChange?: (value: string, country: Country) => void;
  defaultCountry?: string;
}

export const PhoneInput = React.forwardRef<HTMLInputElement, PhoneInputProps>(
  ({ className, value = "", onChange, defaultCountry = "SA", ...props }, ref) => {
    const [open, setOpen] = React.useState(false);
    const [selectedCountry, setSelectedCountry] = React.useState<Country>(
      countries.find((c) => c.code === defaultCountry) || countries[0]
    );
    const [phoneNumber, setPhoneNumber] = React.useState(value);

    const handleCountrySelect = (country: Country) => {
      setSelectedCountry(country);
      setOpen(false);
      onChange?.(phoneNumber, country);
    };

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setPhoneNumber(newValue);
      onChange?.(newValue, selectedCountry);
    };

    React.useEffect(() => {
      setPhoneNumber(value);
    }, [value]);

    return (
      <div className="relative flex">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className="absolute left-0 top-0 h-full rounded-r-none border-r-0 px-3 bg-input-background hover:bg-input-background z-10"
            >
              <ReactCountryFlag
                countryCode={selectedCountry.code}
                svg
                style={{
                  width: '1.5rem',
                  height: '1rem',
                  marginRight: '0.25rem',
                  borderRadius: '0.125rem',
                  objectFit: 'cover'
                }}
              />
              <span className="text-sm font-medium">{selectedCountry.dialCode}</span>
              <ChevronDown className="ml-1 h-4 w-4 opacity-50" />
            </Button>
          </PopoverTrigger>
          <div className="absolute left-[120px] top-1/2 -translate-y-1/2 h-[60%] w-px bg-border z-10" />
          <PopoverContent className="w-[300px] p-0" align="start">
            <Command>
              <CommandInput placeholder={t('auth.signup.layoutCountryPlaceholder')} className="h-9" />
              <CommandList>
                <CommandEmpty>{t('auth.signup.noCountryFound')}</CommandEmpty>
                <CommandGroup>
                  {countries.map((country) => (
                    <CommandItem
                      key={country.code}
                      value={`${country.name} ${country.dialCode}`}
                      onSelect={() => handleCountrySelect(country)}
                      className="cursor-pointer"
                    >
                      <ReactCountryFlag
                        countryCode={country.code}
                        svg
                        style={{
                          width: '1.5rem',
                          height: '1rem',
                          marginRight: '0.5rem',
                          borderRadius: '0.125rem',
                          objectFit: 'cover'
                        }}
                      />
                      <span className="flex-1">{country.name}</span>
                      <span className="text-muted-foreground text-sm">
                        {country.dialCode}
                      </span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
        <Input
          type="tel"
          ref={ref}
          value={phoneNumber}
          onChange={handlePhoneChange}
          className={cn("pl-[8.5rem]", className)}
          {...props}
        />
      </div>
    );
  }
);

PhoneInput.displayName = "PhoneInput";
