import React, { useState } from 'react';
import { Eye, EyeOff, Camera, Phone, MapPin, Home, Building2, Calendar, Briefcase, Target, ChevronsUpDown, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PhoneInput } from '@/components/ui/phone-input';
import { TagInput } from '@/components/ui/tag-input';
import { countries } from '@/lib/countries';
import { getCitiesForCountry } from '@/lib/cities';
import { generalJobs, getSpecializationsForJob } from '@/lib/jobs';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';

interface SignUpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SignUpModal: React.FC<SignUpModalProps> = ({ isOpen, onClose }) => {
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [countryOpen, setCountryOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);
  const [jobOpen, setJobOpen] = useState(false);
  const [specializationOpen, setSpecializationOpen] = useState(false);
  const [bannerImage, setBannerImage] = useState<string | null>(null);
  const [avatarImage, setAvatarImage] = useState<string | null>(null);
  const bannerInputRef = React.useRef<HTMLInputElement>(null);
  const avatarInputRef = React.useRef<HTMLInputElement>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [street, setStreet] = useState('');
  const [buildingNumber, setBuildingNumber] = useState('');
  const [apartmentNumber, setApartmentNumber] = useState('');
  const [accountType, setAccountType] = useState('');
  const [gender, setGender] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [generalJob, setGeneralJob] = useState('');
  const [specializations, setSpecializations] = useState<string[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [businessSector, setBusinessSector] = useState('');
  const [taxNumber, setTaxNumber] = useState('');
  const [servicesOffered, setServicesOffered] = useState<string[]>([]);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [aboutMe, setAboutMe] = useState('');
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const handleBannerImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBannerImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAvatarImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Add specializations to the payload
    console.log('Sign up submitted', { 
      fullName, email, phone, country, city, street, 
      buildingNumber, apartmentNumber, accountType, password,
      specializations,
    });
    // Optionally reset specializations on submit or modal close
    // setSpecializations([]);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-2xl max-h-[80vh] overflow-y-auto bg-background-white border border-border rounded-2xl shadow-2xl animate-fade-in [&::-webkit-scrollbar]:w-[3px] [&::-webkit-scrollbar-track]:bg-gray-200 [&::-webkit-scrollbar-track]:my-14 [&::-webkit-scrollbar-thumb]:bg-primary [&::-webkit-scrollbar-thumb]:rounded-[10px] [&::-webkit-scrollbar-thumb]:hover:bg-primary-light">
        
        {/* Top Bar: Title & Close Button */}
        <div className="flex items-start justify-between p-6 pb-4">
          {/* Left: Title & Subtitle */}
          <div className="flex flex-col ml-[5px]">
            <h2 className="text-lg font-bold text-primary">{t('auth.signup.title')}</h2>
            <p className="text-sm text-muted-foreground mt-1">{t('auth.signup.subtitle')}</p>
          </div>
          
          {/* Right: Close Button */}
          <button
            onClick={onClose}
            className="text-primary hover:text-primary-light transition-colors mr-2"
          >
            <img src="/close-circle.png" alt="Close" className="w-6 h-6" />
          </button>
        </div>

        {/* Hero Banner */}
        <div className="relative w-full px-8">
          <div 
            className={`relative ${bannerImage ? 'h-[225px]' : 'h-42'} overflow-hidden rounded-lg cursor-pointer hover:opacity-90 transition-opacity`}
            onClick={() => bannerInputRef.current?.click()}
          >
            <img 
              src={bannerImage || "/Frame 1000008576.png"} 
              alt="Banner" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 hover:opacity-100 transition-opacity">
              <span className="text-white text-sm font-medium">{t('auth.signup.clickToChangeBanner')}</span>
            </div>
          </div>
          <input
            ref={bannerInputRef}
            type="file"
            accept="image/*"
            onChange={handleBannerImageChange}
            className="hidden"
          />
        </div>
        
        {/* Profile Avatar (Overlapping Banner) */}
        <div className="relative mt-4 flex justify-center">
          <div className="relative">
            <div className="w-28 h-28 rounded-full border-[4px] border-white overflow-hidden bg-secondary shadow-lg">
              <img 
                src={avatarImage || "/Avatar.png"}
                alt="Profile Avatar" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Camera Icon Button */}
            <button
              type="button"
              onClick={() => avatarInputRef.current?.click()}
              className="absolute bottom-0 right-0 cursor-pointer hover:opacity-80 transition-opacity"
            >
              <img src="/Group 1984078420.png" alt="Camera" className="w-8 h-8" />
            </button>
            <input
              ref={avatarInputRef}
              type="file"
              accept="image/*"
              onChange={handleAvatarImageChange}
              className="hidden"
            />
          </div>
        </div>

        {/* Form Container */}
        <div className="px-8 pb-8 pt-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Row 1: Full Name | Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Full Name */}
              <div className="space-y-2">
                <label className="text-base font-medium text-text-dark">
                  {t('auth.signup.fullName')} {t('auth.signup.required')}
                </label>
                <div className="relative">
                  <img src="/profile.png" alt="Profile" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" />
                  <Input
                    type="text"
                    placeholder={t('auth.signup.fullNamePlaceholder')}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="pl-12 h-12 bg-input-background border-border rounded-lg placeholder:text-text-placeholder"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-base font-medium text-text-dark">
                  {t('auth.signup.email')} {t('auth.signup.required')}
                </label>
                <div className="relative">
                  <img src="/sms.png" alt="Email" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" />
                  <Input
                    type="email"
                    placeholder={t('auth.signup.emailPlaceholder')}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-12 h-12 bg-input-background border-border rounded-lg placeholder:text-text-placeholder"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Row 2: Phone Number | Country */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Phone Number */}
              <div className="space-y-2">
                <label className="text-base font-medium text-text-dark">
                  {t('auth.signup.phoneNumber')} {t('auth.signup.required')}
                </label>
                <PhoneInput
                  placeholder={t('auth.signup.phonePlaceholder')}
                  value={phone}
                  onChange={(value) => setPhone(value)}
                  className="h-12 bg-input-background border-border rounded-lg placeholder:text-text-placeholder"
                  defaultCountry="SA"
                  required
                />
              </div>

              {/* Country */}
              <div className="space-y-2">
                <label className="text-base font-medium text-text-dark">
                  {t('auth.signup.country')} {t('auth.signup.required')}
                </label>
                <Popover open={countryOpen} onOpenChange={setCountryOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      role="combobox"
                      aria-expanded={countryOpen}
                      className="w-full h-12 justify-between bg-input-background border-border rounded-lg hover:bg-input-background"
                    >
                      <span className={cn(!country && "text-muted-foreground")}>
                        {country
                          ? countries.find((c) => c.code === country)?.name
                          : t('auth.signup.countryPlaceholder')}
                      </span>
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
                    <Command>
                      <CommandInput placeholder={t('auth.signup.layoutCountryPlaceholder')} className="h-9" />
                      <CommandList>
                        <CommandEmpty>{t('auth.signup.noCountryFound')}</CommandEmpty>
                        <CommandGroup>
                          {countries.map((c) => (
                            <CommandItem
                              key={c.code}
                              value={`${c.name} ${c.code}`}
                              onSelect={() => {
                                setCountry(c.code);
                                setCity(''); // Reset city when country changes
                                setCountryOpen(false);
                              }}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  country === c.code ? "opacity-100" : "opacity-0"
                                )}
                              />
                              {c.name}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            {/* Row 3: City | Street */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* City */}
              <div className="space-y-2">
                <label className="text-base font-medium text-text-dark">
                  {t('auth.signup.city')}
                </label>
                <Popover open={cityOpen} onOpenChange={setCityOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      role="combobox"
                      aria-expanded={cityOpen}
                      disabled={!country}
                      className="w-full h-12 justify-between bg-input-background border-border rounded-lg hover:bg-input-background disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span className={cn(!city && "text-muted-foreground")}>
                        {city || (country ? t('auth.signup.cityPlaceholder') : 'Select country first')}
                      </span>
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
                    <Command>
                      <CommandInput placeholder="Search city..." className="h-9" />
                      <CommandList>
                        <CommandEmpty>No city found.</CommandEmpty>
                        <CommandGroup>
                          {country && getCitiesForCountry(country).map((cityName) => (
                            <CommandItem
                              key={cityName}
                              value={cityName}
                              onSelect={() => {
                                setCity(cityName);
                                setCityOpen(false);
                              }}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  city === cityName ? "opacity-100" : "opacity-0"
                                )}
                              />
                              {cityName}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </div>

              {/* Street */}
              <div className="space-y-2">
                <label className="text-base font-medium text-text-dark">
                  {t('auth.signup.street')}
                </label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder={t('auth.signup.streetPlaceholder')}
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    className="pl-12 h-12 bg-input-background border-border rounded-lg placeholder:text-text-placeholder"
                  />
                </div>
              </div>
            </div>

            {/* Row 4: Building Number | Apartment Number */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Building Number */}
              <div className="space-y-2">
                <label className="text-base font-medium text-text-dark">
                  {t('auth.signup.buildingNumber')}
                </label>
                <div className="relative">
                  <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder={t('auth.signup.buildingNumberPlaceholder')}
                    value={buildingNumber}
                    onChange={(e) => setBuildingNumber(e.target.value)}
                    className="pl-12 h-12 bg-input-background border-border rounded-lg placeholder:text-text-placeholder"
                  />
                </div>
              </div>

              {/* Apartment Number */}
              <div className="space-y-2">
                <label className="text-base font-medium text-text-dark">
                  {t('auth.signup.apartmentNumber')}
                </label>
                <div className="relative">
                  <Home className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder={t('auth.signup.apartmentNumberPlaceholder')}
                    value={apartmentNumber}
                    onChange={(e) => setApartmentNumber(e.target.value)}
                    className="pl-12 h-12 bg-input-background border-border rounded-lg placeholder:text-text-placeholder"
                  />
                </div>
              </div>
            </div>

            {/* Account Type Dropdown */}
            <div className="space-y-2">
              <label className="text-base font-medium text-text-dark">
                {t('auth.signup.accountType')} <span className="text-text-dark">*</span>
              </label>
              <Select value={accountType} onValueChange={setAccountType}>
                <SelectTrigger className="h-12 bg-input-background border-border rounded-lg">
                  <SelectValue placeholder={t('auth.signup.accountTypePlaceholder')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="personal">{t('auth.signup.personalAccount')}</SelectItem>
                  <SelectItem value="company">{t('auth.signup.companyAccount')}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Dynamic Fields Based on Account Type */}
            {accountType === 'personal' && (
              <>
                {/* Row: Gender | Date of Birth */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-base font-medium text-text-dark">
                      {t('auth.signup.gender')}
                    </label>
                    <Select value={gender} onValueChange={setGender}>
                      <SelectTrigger className="h-12 bg-input-background border-border rounded-lg">
                        <SelectValue placeholder={t('auth.signup.genderPlaceholder')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">{t('auth.signup.male')}</SelectItem>
                        <SelectItem value="female">{t('auth.signup.female')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-base font-medium text-text-dark">
                      {t('auth.signup.dateOfBirth')}
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        type="date"
                        value={dateOfBirth}
                        onChange={(e) => setDateOfBirth(e.target.value)}
                        className="pl-12 h-12 bg-input-background border-border rounded-lg"
                      />
                    </div>
                  </div>
                </div>

                {/* Row: General job | Specialization */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-base font-medium text-text-dark">
                      {t('auth.signup.generalJob')}
                    </label>
                    <Popover open={jobOpen} onOpenChange={setJobOpen}>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          role="combobox"
                          aria-expanded={jobOpen}
                          className="w-full h-12 justify-between bg-input-background border-border rounded-lg hover:bg-input-background"
                        >
                          <div className="flex items-center w-full">
                            <Briefcase className="w-5 h-5 mr-3 text-muted-foreground shrink-0" />
                            <span className={cn(!generalJob && "text-muted-foreground")}>
                              {generalJob || t('auth.signup.generalJobPlaceholder')}
                            </span>
                          </div>
                          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
                        <Command>
                          <CommandInput placeholder={t('auth.signup.searchGeneralJob')} className="h-9" />
                          <CommandList>
                            <CommandEmpty>{t('auth.signup.noJobTypeFound')}</CommandEmpty>
                            <CommandGroup>
                              {generalJobs.map((job) => (
                                <CommandItem
                                  key={job}
                                  value={job}
                                  onSelect={() => {
                                    setGeneralJob(job);
                                    setJobOpen(false);
                                  }}
                                >
                                  <Check
                                    className={cn(
                                      "mr-2 h-4 w-4",
                                      generalJob === job ? "opacity-100" : "opacity-0"
                                    )}
                                  />
                                  {job}
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <label className="text-base font-medium text-text-dark">
                      {t('auth.signup.specialization')} (max 4)
                    </label>
                    <Popover open={specializationOpen} onOpenChange={setSpecializationOpen}>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          role="combobox"
                          aria-expanded={specializationOpen}
                          disabled={!generalJob}
                          className="w-full h-12 justify-between bg-input-background border-border rounded-lg hover:bg-input-background disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <div
                            className="flex items-center w-full flex-wrap gap-1 min-h-[28px] px-3 py-1 bg-input-background rounded-lg border border-transparent focus-within:border-primary overflow-x-auto"
                            style={{ minHeight: 40, maxHeight: 40 }}
                          >
                            <Target className="w-5 h-5 mr-3 text-muted-foreground shrink-0" />
                            {specializations.length === 0 ? (
                              <span className="text-muted-foreground">
                                {generalJob ? t('auth.signup.specializationPlaceholder') : t('auth.signup.selectGeneralJobFirst')}
                              </span>
                            ) : (
                              specializations.map((spec) => (
                                <span key={spec} className="flex items-center bg-primary/10 text-primary px-2 py-1 rounded text-xs mr-1 mt-1 mb-1">
                                  {spec}
                                  <span
                                    role="button"
                                    tabIndex={0}
                                    className="ml-1 text-primary hover:text-primary-light focus:outline-none cursor-pointer select-none"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSpecializations((prev) => prev.filter((s) => s !== spec));
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        setSpecializations((prev) => prev.filter((s) => s !== spec));
                                      }
                                    }}
                                    aria-label={`Remove ${spec}`}
                                  >
                                    ×
                                  </span>
                                </span>
                              ))
                            )}
                          </div>
                          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
                        <Command>
                          <CommandInput placeholder={t('auth.signup.searchSpecialization')} className="h-9" />
                          <CommandList>
                            <CommandEmpty>{t('auth.signup.noSpecializationFound')}</CommandEmpty>
                            <CommandGroup>
                              {generalJob && getSpecializationsForJob(generalJob).map((spec) => (
                                <CommandItem
                                  key={spec}
                                  value={spec}
                                  onSelect={() => {
                                    setSpecializations((prev) => {
                                      if (prev.includes(spec)) {
                                        return prev.filter((s) => s !== spec);
                                      }
                                      if (prev.length < 4) {
                                        return [...prev, spec];
                                      }
                                      return prev;
                                    });
                                  }}
                                >
                                  <Check
                                    className={cn(
                                      "mr-2 h-4 w-4",
                                      specializations.includes(spec) ? "opacity-100" : "opacity-0"
                                    )}
                                  />
                                  {spec}
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                {/* Skills */}
                <div className="space-y-2">
                  <label className="text-base font-medium text-text-dark">
                    {t('auth.signup.skills')}
                  </label>
                  <TagInput
                    value={skills}
                    onChange={setSkills}
                    placeholder={t('auth.signup.skillsPlaceholder')}
                  />
                </div>
              </>
            )}

            {accountType === 'company' && (
              <>
                {/* Row: Business Sector | Tax Number */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-base font-medium text-text-dark">
                      {t('auth.signup.businessSector')}
                    </label>
                    <Select value={businessSector} onValueChange={setBusinessSector}>
                      <SelectTrigger className="h-12 bg-input-background border-border rounded-lg">
                        <SelectValue placeholder={t('auth.signup.businessSectorPlaceholder')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="technology">{t('auth.sectors.technology')}</SelectItem>
                        <SelectItem value="retail">{t('auth.sectors.retail')}</SelectItem>
                        <SelectItem value="healthcare">{t('auth.sectors.healthcare')}</SelectItem>
                        <SelectItem value="finance">{t('auth.sectors.finance')}</SelectItem>
                        <SelectItem value="education">{t('auth.sectors.education')}</SelectItem>
                        <SelectItem value="other">{t('auth.sectors.other')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-base font-medium text-text-dark">
                      {t('auth.signup.taxNumber')}
                    </label>
                    <Input
                      type="text"
                      placeholder={t('auth.signup.taxNumberPlaceholder')}
                      value={taxNumber}
                      onChange={(e) => setTaxNumber(e.target.value)}
                      className="h-12 bg-input-background border-border rounded-lg placeholder:text-text-placeholder"
                    />
                  </div>
                </div>

                {/* Services Offered */}
                <div className="space-y-2">
                  <label className="text-base font-medium text-text-dark">
                    {t('auth.signup.servicesOffered')}
                  </label>
                  <TagInput
                    value={servicesOffered}
                    onChange={setServicesOffered}
                    placeholder={t('auth.signup.servicesOfferedPlaceholder')}
                  />
                </div>
              </>
            )}

            {/* Row 5: Password | Confirm Password */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Password */}
              <div className="space-y-2">
                <label className="text-base font-medium text-text-dark">
                  {t('auth.signup.password')} {t('auth.signup.required')}
                </label>
                <div className="relative">
                  <img src="/lock1.png" alt="Password" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" />
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder={t('auth.signup.passwordPlaceholder')}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-12 pr-12 h-12 bg-input-background border-border rounded-lg placeholder:text-text-placeholder"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-text-dark transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <label className="text-base font-medium text-text-dark">
                  {t('auth.signup.confirmPassword')} {t('auth.signup.required')}
                </label>
                <div className="relative">
                  <img src="/lock1.png" alt="Password" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" />
                  <Input
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder={t('auth.signup.confirmPasswordPlaceholder')}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="pl-12 pr-12 h-12 bg-input-background border-border rounded-lg placeholder:text-text-placeholder"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-text-dark transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* About me Section */}
            <div className="space-y-2">
              <label className="text-base font-medium text-text-dark">
                {t('auth.signup.aboutMe')}
              </label>
              <div className="relative">
                <Textarea
                  placeholder={t('auth.signup.aboutMePlaceholder')}
                  value={aboutMe}
                  onChange={(e) => setAboutMe(e.target.value.slice(0, 700))}
                  className="min-h-[120px] bg-input-background border-border rounded-lg placeholder:text-text-placeholder resize-none pb-8"
                  maxLength={700}
                />
                <span className="absolute bottom-3 right-4 text-sm text-muted-foreground">
                  {aboutMe.length}/700
                </span>
              </div>
            </div>

            {/* Terms & Conditions Checkbox */}
            <div className="flex items-start gap-3">
              <Checkbox
                id="terms"
                checked={agreeToTerms}
                onCheckedChange={(checked) => setAgreeToTerms(checked as boolean)}
                className="mt-1 border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
              />
              <label htmlFor="terms" className="text-sm text-text-dark cursor-pointer leading-relaxed">
                {t('auth.signup.agreeToTerms')}{' '}
                <a href="#" className="text-primary underline hover:text-primary-light">
                  {t('auth.signup.termCondition')}
                </a>
                {' '}&{' '}
                <a href="#" className="text-primary underline hover:text-primary-light">
                  {t('auth.signup.privacyPolicy')}
                </a>
              </label>
            </div>

            {/* Sign Up Button */}
            <div className="pt-2">
              <Button
                type="submit"
                className="w-full h-12 bg-primary hover:bg-primary-light text-primary-foreground font-semibold text-base rounded-lg transition-colors"
              >
                {t('auth.signup.signUpButton')}
              </Button>
            </div>

            {/* Login Link */}
            <p className="text-center text-base text-text-dark">
              {t('auth.signup.haveAccount')}{' '}
              <button 
                type="button"
                onClick={onClose}
                className="text-primary font-semibold hover:underline"
              >
                {t('auth.signup.login')}
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUpModal;
