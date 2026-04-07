'use client';

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { AlertCircle, CheckCircle2, ChevronDown } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from './ui/command';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';

// Florida counties list
const FL_COUNTIES = [
  'Alachua', 'Baker', 'Bay', 'Bradford', 'Brevard', 'Broward', 'Calhoun', 'Charlotte', 'Citrus', 'Clay',
  'Collier', 'Columbia', 'DeSoto', 'Dixie', 'Duval', 'Escambia', 'Flagler', 'Franklin', 'Gadsden', 'Gilchrist',
  'Glades', 'Gulf', 'Hamilton', 'Hardee', 'Hendry', 'Hernando', 'Highlands', 'Hillsborough', 'Holmes', 'Indian River',
  'Jackson', 'Jefferson', 'Lafayette', 'Lake', 'Lee', 'Leon', 'Levy', 'Liberty', 'Madison', 'Manatee',
  'Marion', 'Martin', 'Miami-Dade', 'Monroe', 'Nassau', 'Okaloosa', 'Okeechobee', 'Orange', 'Osceola', 'Palm Beach',
  'Pasco', 'Pinellas', 'Polk', 'Putnam', 'St. Johns', 'St. Lucie', 'Santa Rosa', 'Sarasota', 'Seminole', 'Sumter',
  'Suwannee', 'Taylor', 'Union', 'Volusia', 'Wakulla', 'Walton', 'Washington',
];

const validationSchema = z.object({
  // Personal & Business Info
  fullName: z.string().min(2, 'Full name is required'),
  businessName: z.string().optional(),
  phone: z.string().regex(/^\(\d{3}\) \d{3}-\d{4}$/, 'Invalid phone format'),
  email: z.string().email('Invalid email address'),
  counties: z.array(z.string()).min(1, 'Select at least one county'),

  // Credentials & Compliance
  hasInsurance: z.enum(['yes', 'no'], { errorMap: () => ({ message: 'Insurance status is required' }) }),
  insuranceCoverage: z.string().optional(),
  workerComp: z.enum(['yes', 'no', 'sole'], { errorMap: () => ({ message: 'Select an option' }) }),
  contractorLicense: z.string().optional(),
  ppwRegistered: z.enum(['yes', 'no', 'never'], { errorMap: () => ({ message: 'PPW status is required' }) }),

  // Experience & Capacity
  yearsExperience: z.string().min(1, 'Years of experience is required'),
  services: z.array(z.string()).min(1, 'Select at least one service'),
  hasTransportation: z.enum(['yes', 'no'], { errorMap: () => ({ message: 'Select an option' }) }),
  workCapacity: z.string().min(1, 'Work capacity is required'),
  teamSize: z.enum(['solo', 'small', 'large'], { errorMap: () => ({ message: 'Select an option' }) }),

  // References & Background
  previousServicers: z.array(z.string()).default([]),
  backgroundCheck: z.enum(['yes', 'no', 'onfile'], { errorMap: () => ({ message: 'Select an option' }) }),
  notes: z.string().optional(),

  // Agreement
  agreeTerms: z.boolean().refine(v => v === true, 'You must agree to the terms'),
});

type FormData = z.infer<typeof validationSchema>;

const SERVICE_OPTIONS = [
  'Lawn Maintenance',
  'Property Preservation',
  'Board-Ups & Securing',
  'Inspections & Reports',
  'Interior Repairs',
  'Exterior Repairs',
  'Debris Removal',
  'Winterizations',
  'Lock Changes',
  'Hazmat Coordination',
  'Emergency Response',
  'REO Cleanouts',
];

const SERVICER_OPTIONS = [
  'Safeguard Properties',
  'MCS',
  'Cyprexx',
  'Carrington',
  'Assetshield / ServiceLink',
  'First Allegiance',
  'Other',
  'None',
];

export function VendorForm() {
  const [submitted, setSubmitted] = useState(false);
  const [openCounties, setOpenCounties] = useState(false);
  const [openServicers, setOpenServicers] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
    trigger,
  } = useForm<FormData>({
    resolver: zodResolver(validationSchema),
    defaultValues: {
      counties: [],
      services: [],
      previousServicers: [],
      hasInsurance: undefined,
      workerComp: undefined,
      ppwRegistered: undefined,
      hasTransportation: undefined,
      backgroundCheck: undefined,
      teamSize: undefined,
    },
  });

  const hasInsurance = watch('hasInsurance');
  const ppwRegistered = watch('ppwRegistered');
  const selectedCounties = watch('counties');
  const selectedServices = watch('services');
  const selectedServicers = watch('previousServicers');

  const onSubmit = async (data: FormData) => {
    try {
      const response = await fetch('/api/vendor-apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          submittedAt: new Date().toISOString(),
          status: 'pending_review',
        }),
      });

      if (response.ok) {
        setSubmitted(true);
      }
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  if (submitted) {
    return (
      <Card className="w-full max-w-md mx-auto p-6 sm:p-8 border-0 shadow-lg">
        <div className="text-center">
          <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
          <h3 className="text-2xl font-semibold text-primary mb-2">Application Received!</h3>
          <p className="text-muted-foreground">
            We&apos;ll review your info and reach out within 1 business day to discuss onboarding.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl mx-auto p-6 sm:p-8 border-0 shadow-lg">
      <div className="mb-6">
        <h3 className="text-xl sm:text-2xl font-semibold text-primary mb-1">Vendor Application</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Join our Florida field network — we&apos;ll review your application within 1 business day.
        </p>
        <Badge variant="default" className="bg-green-600 hover:bg-green-700">
          Now Accepting Vendors in All 67 FL Counties
        </Badge>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Personal & Business Info */}
        <div className="space-y-4">
          <h4 className="font-semibold text-primary">Personal & Business Information</h4>

          <div>
            <Label htmlFor="fullName" className="mb-2">
              Full Legal Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="fullName"
              placeholder="John Smith"
              {...register('fullName')}
              className={errors.fullName ? 'border-red-500' : ''}
            />
            {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>}
          </div>

          <div>
            <Label htmlFor="businessName" className="mb-2">
              Business Name / DBA
            </Label>
            <Input
              id="businessName"
              placeholder="Leave blank if sole proprietor"
              {...register('businessName')}
            />
          </div>

          <div>
            <Label htmlFor="phone" className="mb-2">
              Phone Number <span className="text-red-500">*</span>
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="(123) 456-7890"
              {...register('phone')}
              className={errors.phone ? 'border-red-500' : ''}
            />
            {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
          </div>

          <div>
            <Label htmlFor="email" className="mb-2">
              Email Address <span className="text-red-500">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="john@example.com"
              {...register('email')}
              className={errors.email ? 'border-red-500' : ''}
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <Label className="mb-2 block">
              Florida County / Service Area <span className="text-red-500">*</span>
            </Label>
            <Controller
              name="counties"
              control={control}
              render={({ field }) => (
                <Popover open={openCounties} onOpenChange={setOpenCounties}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-between"
                    >
                      {field.value.length > 0
                        ? `${field.value.length} county/counties selected`
                        : 'Select your coverage counties'}
                      <ChevronDown className="w-4 h-4" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0" align="start">
                    <Command>
                      <CommandInput placeholder="Search counties..." />
                      <CommandEmpty>No county found.</CommandEmpty>
                      <CommandList>
                        <CommandGroup>
                          {FL_COUNTIES.map((county) => (
                            <CommandItem
                              key={county}
                              onSelect={() => {
                                const newCounties = field.value.includes(county)
                                  ? field.value.filter(c => c !== county)
                                  : [...field.value, county];
                                field.onChange(newCounties);
                              }}
                            >
                              <Checkbox
                                checked={field.value.includes(county)}
                                className="mr-2"
                              />
                              {county}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              )}
            />
            {errors.counties && <p className="text-red-500 text-sm mt-1">{errors.counties.message}</p>}
          </div>
        </div>

        {/* Credentials & Compliance */}
        <div className="space-y-4">
          <h4 className="font-semibold text-primary">Credentials & Compliance</h4>

          <div>
            <Label className="mb-3 block">
              Do you carry General Liability Insurance? <span className="text-red-500">*</span>
            </Label>
            <Controller
              name="hasInsurance"
              control={control}
              render={({ field }) => (
                <RadioGroup value={field.value || ''} onValueChange={field.onChange}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="insurance-yes" />
                    <Label htmlFor="insurance-yes">Yes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="insurance-no" />
                    <Label htmlFor="insurance-no">No</Label>
                  </div>
                </RadioGroup>
              )}
            />
            {hasInsurance === 'no' && (
              <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded flex gap-2">
                <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-yellow-800">
                  Insurance is required to receive work orders.{' '}
                  <a href="#" className="underline font-semibold">
                    Learn about our preferred insurance partners →
                  </a>
                </div>
              </div>
            )}
            {errors.hasInsurance && <p className="text-red-500 text-sm mt-1">{errors.hasInsurance.message}</p>}
          </div>

          <div>
            <Label htmlFor="insuranceCoverage" className="mb-2 block">
              Insurance Coverage Amount
            </Label>
            <Controller
              name="insuranceCoverage"
              control={control}
              render={({ field }) => (
                <Select value={field.value || ''} onValueChange={field.onChange}>
                  <SelectTrigger id="insuranceCoverage">
                    <SelectValue placeholder="Select coverage amount" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="500k-1m">$500K / $1M</SelectItem>
                    <SelectItem value="1m-2m">$1M / $2M</SelectItem>
                    <SelectItem value="2m-4m">$2M / $4M</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          <div>
            <Label className="mb-3 block">
              Do you have Workers&apos; Comp or a signed Waiver? <span className="text-red-500">*</span>
            </Label>
            <Controller
              name="workerComp"
              control={control}
              render={({ field }) => (
                <RadioGroup value={field.value || ''} onValueChange={field.onChange}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="workercomp-yes" />
                    <Label htmlFor="workercomp-yes">Yes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="workercomp-no" />
                    <Label htmlFor="workercomp-no">No</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="sole" id="workercomp-sole" />
                    <Label htmlFor="workercomp-sole">Sole Proprietor Exempt</Label>
                  </div>
                </RadioGroup>
              )}
            />
          </div>

          <div>
            <Label htmlFor="contractorLicense" className="mb-2">
              FL Contractor License Number
            </Label>
            <Input
              id="contractorLicense"
              placeholder="If applicable"
              {...register('contractorLicense')}
            />
          </div>

          <div>
            <Label className="mb-3 block">
              Are you currently registered on PPW (Property Preservation Wizard)? <span className="text-red-500">*</span>
            </Label>
            <Controller
              name="ppwRegistered"
              control={control}
              render={({ field }) => (
                <RadioGroup value={field.value || ''} onValueChange={field.onChange}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="ppw-yes" />
                    <Label htmlFor="ppw-yes">Yes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="ppw-no" />
                    <Label htmlFor="ppw-no">No</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="never" id="ppw-never" />
                    <Label htmlFor="ppw-never">Never heard of it</Label>
                  </div>
                </RadioGroup>
              )}
            />
            {(ppwRegistered === 'no' || ppwRegistered === 'never') && (
              <p className="text-sm text-blue-700 mt-3 p-3 bg-blue-50 border border-blue-200 rounded">
                PPW registration is required. We&apos;ll walk you through it during onboarding.
              </p>
            )}
            {errors.ppwRegistered && <p className="text-red-500 text-sm mt-1">{errors.ppwRegistered.message}</p>}
          </div>
        </div>

        {/* Experience & Capacity */}
        <div className="space-y-4">
          <h4 className="font-semibold text-primary">Experience & Capacity</h4>

          <div>
            <Label htmlFor="yearsExperience" className="mb-2 block">
              Years of field service experience <span className="text-red-500">*</span>
            </Label>
            <Controller
              name="yearsExperience"
              control={control}
              render={({ field }) => (
                <Select value={field.value || ''} onValueChange={field.onChange}>
                  <SelectTrigger id="yearsExperience">
                    <SelectValue placeholder="Select experience level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="less-1">Less than 1 year</SelectItem>
                    <SelectItem value="1-3">1–3 years</SelectItem>
                    <SelectItem value="3-5">3–5 years</SelectItem>
                    <SelectItem value="5plus">5+ years</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
            {errors.yearsExperience && <p className="text-red-500 text-sm mt-1">{errors.yearsExperience.message}</p>}
          </div>

          <div>
            <Label className="mb-3 block">
              Services you can perform <span className="text-red-500">*</span>
            </Label>
            <Controller
              name="services"
              control={control}
              render={({ field }) => (
                <div className="grid grid-cols-2 gap-3">
                  {SERVICE_OPTIONS.map((service) => (
                    <button
                      key={service}
                      type="button"
                      onClick={() => {
                        const newServices = field.value.includes(service)
                          ? field.value.filter(s => s !== service)
                          : [...field.value, service];
                        field.onChange(newServices);
                      }}
                      className={`px-3 py-2 rounded-full border-2 text-sm font-medium transition-colors ${
                        field.value.includes(service)
                          ? 'bg-accent text-white border-accent'
                          : 'border-primary text-primary hover:bg-primary/5'
                      }`}
                    >
                      {service}
                    </button>
                  ))}
                </div>
              )}
            />
            {errors.services && <p className="text-red-500 text-sm mt-1">{errors.services.message}</p>}
          </div>

          <div>
            <Label className="mb-3 block">
              Do you have reliable transportation and tools? <span className="text-red-500">*</span>
            </Label>
            <Controller
              name="hasTransportation"
              control={control}
              render={({ field }) => (
                <RadioGroup value={field.value || ''} onValueChange={field.onChange}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="transport-yes" />
                    <Label htmlFor="transport-yes">Yes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="transport-no" />
                    <Label htmlFor="transport-no">No</Label>
                  </div>
                </RadioGroup>
              )}
            />
            {errors.hasTransportation && <p className="text-red-500 text-sm mt-1">{errors.hasTransportation.message}</p>}
          </div>

          <div>
            <Label htmlFor="workCapacity" className="mb-2 block">
              Weekly work order capacity <span className="text-red-500">*</span>
            </Label>
            <Controller
              name="workCapacity"
              control={control}
              render={({ field }) => (
                <Select value={field.value || ''} onValueChange={field.onChange}>
                  <SelectTrigger id="workCapacity">
                    <SelectValue placeholder="Select capacity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-5">1–5</SelectItem>
                    <SelectItem value="5-15">5–15</SelectItem>
                    <SelectItem value="15-30">15–30</SelectItem>
                    <SelectItem value="30plus">30+</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
            {errors.workCapacity && <p className="text-red-500 text-sm mt-1">{errors.workCapacity.message}</p>}
          </div>

          <div>
            <Label className="mb-3 block">
              Do you have a team or work solo? <span className="text-red-500">*</span>
            </Label>
            <Controller
              name="teamSize"
              control={control}
              render={({ field }) => (
                <RadioGroup value={field.value || ''} onValueChange={field.onChange}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="solo" id="team-solo" />
                    <Label htmlFor="team-solo">Solo Technician</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="small" id="team-small" />
                    <Label htmlFor="team-small">Small Crew (2–4)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="large" id="team-large" />
                    <Label htmlFor="team-large">Larger Team (5+)</Label>
                  </div>
                </RadioGroup>
              )}
            />
            {errors.teamSize && <p className="text-red-500 text-sm mt-1">{errors.teamSize.message}</p>}
          </div>
        </div>

        {/* References & Background */}
        <div className="space-y-4">
          <h4 className="font-semibold text-primary">References & Background</h4>

          <div>
            <Label className="mb-3 block">
              Have you worked with any national servicers before?
            </Label>
            <Controller
              name="previousServicers"
              control={control}
              render={({ field }) => (
                <Popover open={openServicers} onOpenChange={setOpenServicers}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-between"
                    >
                      {field.value.length > 0
                        ? `${field.value.length} servicer(s) selected`
                        : 'Select servicers'}
                      <ChevronDown className="w-4 h-4" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0" align="start">
                    <Command>
                      <CommandInput placeholder="Search servicers..." />
                      <CommandEmpty>No servicer found.</CommandEmpty>
                      <CommandList>
                        <CommandGroup>
                          {SERVICER_OPTIONS.map((servicer) => (
                            <CommandItem
                              key={servicer}
                              onSelect={() => {
                                const newServicers = field.value.includes(servicer)
                                  ? field.value.filter(s => s !== servicer)
                                  : [...field.value, servicer];
                                field.onChange(newServicers);
                              }}
                            >
                              <Checkbox
                                checked={field.value.includes(servicer)}
                                className="mr-2"
                              />
                              {servicer}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              )}
            />
          </div>

          <div>
            <Label className="mb-3 block">
              Are you willing to submit to a background check? <span className="text-red-500">*</span>
            </Label>
            <Controller
              name="backgroundCheck"
              control={control}
              render={({ field }) => (
                <RadioGroup value={field.value || ''} onValueChange={field.onChange}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="bg-yes" />
                    <Label htmlFor="bg-yes">Yes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="bg-no" />
                    <Label htmlFor="bg-no">No</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="onfile" id="bg-onfile" />
                    <Label htmlFor="bg-onfile">Already have one on file</Label>
                  </div>
                </RadioGroup>
              )}
            />
            {errors.backgroundCheck && <p className="text-red-500 text-sm mt-1">{errors.backgroundCheck.message}</p>}
          </div>

          <div>
            <Label htmlFor="notes" className="mb-2 block">
              Additional notes or certifications
            </Label>
            <Textarea
              id="notes"
              placeholder="Any relevant certifications, specializations, or notes for our team"
              rows={3}
              {...register('notes')}
            />
          </div>
        </div>

        {/* Agreement & Submit */}
        <div className="space-y-4 pt-4 border-t">
          <div className="flex items-start space-x-3">
            <Controller
              name="agreeTerms"
              control={control}
              render={({ field }) => (
                <Checkbox
                  id="agree"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  className={errors.agreeTerms ? 'border-red-500' : ''}
                />
              )}
            />
            <Label htmlFor="agree" className="text-sm cursor-pointer">
              I confirm all information provided is accurate and I agree to Prestige Field Services&apos;{' '}
              <a href="#" className="text-accent hover:underline font-semibold">
                Vendor Terms & Subcontractor Agreement
              </a>
            </Label>
          </div>
          {errors.agreeTerms && <p className="text-red-500 text-sm">{errors.agreeTerms.message}</p>}

          <Button
            type="submit"
            className="w-full bg-accent hover:bg-accent/90 text-white font-semibold h-10 rounded text-base"
          >
            Submit Application →
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            By submitting, you agree to be contacted by our team. We do not sell vendor data.
          </p>
        </div>
      </form>
    </Card>
  );
}
