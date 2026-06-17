import React, { useState } from 'react';

const departments = [
  'General Medicine',
  'General Surgery',
  'Obstetrics & Gynaecology',
  'Paediatrics',
  'Orthopaedics',
  'Diabetes Care',
  'Emergency Medicine',
  'Family Healthcare'
];

interface FormState {
  name: string;
  mobile: string;
  age: string;
  gender: string;
  department: string;
  date: string;
  time: string;
  message: string;
}

interface FormErrors {
  name?: string;
  mobile?: string;
  age?: string;
  gender?: string;
  department?: string;
  date?: string;
  time?: string;
}

export default function AppointmentForm() {
  const [form, setForm] = useState<FormState>({
    name: '',
    mobile: '',
    age: '',
    gender: '',
    department: '',
    date: '',
    time: '',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.name.trim()) newErrors.name = 'Patient name is required';
    
    if (!form.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^[0-9]{10}$/.test(form.mobile.trim())) {
      newErrors.mobile = 'Please enter a valid 10-digit mobile number';
    }

    if (!form.age.trim()) {
      newErrors.age = 'Age is required';
    } else {
      const parsedAge = parseInt(form.age.trim(), 10);
      if (isNaN(parsedAge) || parsedAge <= 0 || parsedAge > 120) {
        newErrors.age = 'Please enter a valid age';
      }
    }

    if (!form.gender) newErrors.gender = 'Please select a gender';
    if (!form.department) newErrors.department = 'Please select a clinical department';
    if (!form.date) newErrors.date = 'Preferred consultation date is required';
    if (!form.time) newErrors.time = 'Preferred consultation time is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const formatWhatsAppMessage = () => {
    const msg = `*VYASINI MULTI SPECIALTY HOSPITAL - APPOINTMENT*
    
*Patient Name:* ${form.name.trim()}
*Age / Gender:* ${form.age.trim()} / ${form.gender}
*Mobile Number:* ${form.mobile.trim()}
*Department:* ${form.department}
*Preferred Date:* ${form.date}
*Preferred Time:* ${form.time}
*Message:* ${form.message.trim() || 'N/A'}`;

    return encodeURIComponent(msg);
  };

  const formatEmailMessage = () => {
    const subject = encodeURIComponent(`Appointment Request - ${form.name.trim()}`);
    const body = encodeURIComponent(`VYASINI MULTI SPECIALTY HOSPITAL - APPOINTMENT BOOKING

Patient Details:
----------------------------------------
Name: ${form.name.trim()}
Age / Gender: ${form.age.trim()} / ${form.gender}
Mobile: ${form.mobile.trim()}

Consultation Details:
----------------------------------------
Department: ${form.department}
Preferred Date: ${form.date}
Preferred Time: ${form.time}

Additional Note:
${form.message.trim() || 'No additional message provided.'}`);

    return { subject, body };
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    setIsSubmitted(true);
    const waUrl = `https://wa.me/919042571234?text=${formatWhatsAppMessage()}`;
    window.open(waUrl, '_blank');
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitted(true);
    const { subject, body } = formatEmailMessage();
    const mailtoUrl = `mailto:appointment@vyasinihospital.com?subject=${subject}&body=${body}`;
    window.location.href = mailtoUrl;
  };

  const handleReset = () => {
    setForm({
      name: '',
      mobile: '',
      age: '',
      gender: '',
      department: '',
      date: '',
      time: '',
      message: ''
    });
    setErrors({});
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <div className="glass-card p-8 sm:p-12 rounded-3xl border border-primary/20 text-center max-w-2xl mx-auto space-y-6">
        <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center text-primary text-3xl font-extrabold mx-auto">
          ✓
        </div>
        <h3 className="text-2xl font-bold text-white">Booking Triggered Successfully</h3>
        <p className="text-slate-300 text-sm font-light leading-relaxed max-w-md mx-auto">
          We have generated your request parameters. If you submitted via WhatsApp, check your chat window. If via Email, confirm in your mail client.
        </p>
        <button
          onClick={handleReset}
          className="px-6 py-2.5 bg-slate-800 text-slate-300 hover:text-white rounded-full border border-white/5 hover:border-primary/20 text-sm transition-all"
        >
          Book Another Appointment
        </button>
      </div>
    );
  }

  return (
    <form className="glass-card p-6 sm:p-10 rounded-3xl border border-white/5 space-y-6 max-w-3xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Name */}
        <div className="space-y-1.5">
          <label className="text-slate-300 text-xs font-semibold uppercase tracking-wider block">Patient Full Name</label>
          <input
            type="text"
            placeholder="John Doe"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            className={`w-full bg-slate-900/60 border ${errors.name ? 'border-red-500/50' : 'border-white/5'} focus:border-primary/50 text-slate-100 rounded-xl py-3 px-4 text-sm focus:outline-none transition-colors`}
          />
          {errors.name && <p className="text-red-500 text-[10px] font-medium mt-1">{errors.name}</p>}
        </div>

        {/* Mobile */}
        <div className="space-y-1.5">
          <label className="text-slate-300 text-xs font-semibold uppercase tracking-wider block">Mobile Number</label>
          <input
            type="tel"
            placeholder="9042571234"
            maxLength={10}
            value={form.mobile}
            onChange={e => setForm({ ...form, mobile: e.target.value })}
            className={`w-full bg-slate-900/60 border ${errors.mobile ? 'border-red-500/50' : 'border-white/5'} focus:border-primary/50 text-slate-100 rounded-xl py-3 px-4 text-sm focus:outline-none transition-colors`}
          />
          {errors.mobile && <p className="text-red-500 text-[10px] font-medium mt-1">{errors.mobile}</p>}
        </div>

        {/* Age */}
        <div className="space-y-1.5">
          <label className="text-slate-300 text-xs font-semibold uppercase tracking-wider block">Age</label>
          <input
            type="number"
            placeholder="35"
            value={form.age}
            onChange={e => setForm({ ...form, age: e.target.value })}
            className={`w-full bg-slate-900/60 border ${errors.age ? 'border-red-500/50' : 'border-white/5'} focus:border-primary/50 text-slate-100 rounded-xl py-3 px-4 text-sm focus:outline-none transition-colors`}
          />
          {errors.age && <p className="text-red-500 text-[10px] font-medium mt-1">{errors.age}</p>}
        </div>

        {/* Gender */}
        <div className="space-y-1.5">
          <label className="text-slate-300 text-xs font-semibold uppercase tracking-wider block">Gender</label>
          <select
            value={form.gender}
            onChange={e => setForm({ ...form, gender: e.target.value })}
            className={`w-full bg-slate-900/60 border ${errors.gender ? 'border-red-500/50' : 'border-white/5'} focus:border-primary/50 text-slate-300 rounded-xl py-3 px-4 text-sm focus:outline-none transition-colors`}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          {errors.gender && <p className="text-red-500 text-[10px] font-medium mt-1">{errors.gender}</p>}
        </div>

        {/* Department */}
        <div className="space-y-1.5">
          <label className="text-slate-300 text-xs font-semibold uppercase tracking-wider block">Clinical Department</label>
          <select
            value={form.department}
            onChange={e => setForm({ ...form, department: e.target.value })}
            className={`w-full bg-slate-900/60 border ${errors.department ? 'border-red-500/50' : 'border-white/5'} focus:border-primary/50 text-slate-300 rounded-xl py-3 px-4 text-sm focus:outline-none transition-colors`}
          >
            <option value="">Select Department</option>
            {departments.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          {errors.department && <p className="text-red-500 text-[10px] font-medium mt-1">{errors.department}</p>}
        </div>

        {/* Preferred Date */}
        <div className="space-y-1.5">
          <label className="text-slate-300 text-xs font-semibold uppercase tracking-wider block">Preferred Date</label>
          <input
            type="date"
            value={form.date}
            onChange={e => setForm({ ...form, date: e.target.value })}
            className={`w-full bg-slate-900/60 border ${errors.date ? 'border-red-500/50' : 'border-white/5'} focus:border-primary/50 text-slate-300 rounded-xl py-3 px-4 text-sm focus:outline-none transition-colors`}
          />
          {errors.date && <p className="text-red-500 text-[10px] font-medium mt-1">{errors.date}</p>}
        </div>

        {/* Preferred Time */}
        <div className="space-y-1.5 md:col-span-2">
          <label className="text-slate-300 text-xs font-semibold uppercase tracking-wider block">Preferred Time Slot</label>
          <select
            value={form.time}
            onChange={e => setForm({ ...form, time: e.target.value })}
            className={`w-full bg-slate-900/60 border ${errors.time ? 'border-red-500/50' : 'border-white/5'} focus:border-primary/50 text-slate-300 rounded-xl py-3 px-4 text-sm focus:outline-none transition-colors`}
          >
            <option value="">Select Time Slot</option>
            <option value="Morning (9:00 AM - 12:00 PM)">Morning (9:00 AM - 12:00 PM)</option>
            <option value="Afternoon (12:00 PM - 3:00 PM)">Afternoon (12:00 PM - 3:00 PM)</option>
            <option value="Evening (4:00 PM - 8:00 PM)">Evening (4:00 PM - 8:00 PM)</option>
          </select>
          {errors.time && <p className="text-red-500 text-[10px] font-medium mt-1">{errors.time}</p>}
        </div>

        {/* Message */}
        <div className="space-y-1.5 md:col-span-2">
          <label className="text-slate-300 text-xs font-semibold uppercase tracking-wider block">Note / Message (Optional)</label>
          <textarea
            placeholder="List any symptoms or history..."
            value={form.message}
            rows={4}
            onChange={e => setForm({ ...form, message: e.target.value })}
            className="w-full bg-slate-900/60 border border-white/5 focus:border-primary/50 text-slate-100 rounded-xl py-3 px-4 text-sm focus:outline-none transition-colors resize-none"
          ></textarea>
        </div>
      </div>

      {/* Buttons wrapper: equal width, no icons, responsive */}
      <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row gap-4">
        <button
          onClick={handleWhatsAppSubmit}
          className="flex-1 text-center py-4 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm sm:text-base rounded-xl transition-all duration-300 shadow-lg shadow-green-500/10"
        >
          Submit via WhatsApp
        </button>
        <button
          onClick={handleEmailSubmit}
          className="flex-1 text-center py-4 bg-gradient-to-r from-primary to-secondary text-white font-bold text-sm sm:text-base rounded-xl transition-all duration-300 shadow-lg shadow-primary/10"
        >
          Submit via Email
        </button>
      </div>
    </form>
  );
}
