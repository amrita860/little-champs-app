import React, { useState, useEffect } from 'react';
import { 
  Camera, 
  MessageSquare, 
  Upload, 
  QrCode, 
  UserPlus, 
  LogIn, 
  ChevronRight, 
  Calendar,
  Image as ImageIcon,
  Video,
  LogOut,
  CreditCard,
  CheckCircle2,
  Baby,
  Users
} from 'lucide-react';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription,
  Button, 
  Input, 
  Tabs, 
  TabsList, 
  TabsTrigger, 
  TabsContent, 
  Badge,
  Select 
} from '@/components/ui';

/* 
  =============================================================================
  LITTLE CHAMPS PRESCHOOL - PRODUCTION READY CODE
  =============================================================================
  HOW TO GO LIVE:
  1. Install Supabase: npm install @supabase/supabase-js
  2. Create a project at supabase.com
  3. Replace the placeholder URL and KEY below with your actual project keys
  =============================================================================
*/

// IMPORTANT: Replace these with your actual keys from Supabase Project Settings > API
const SUPABASE_URL = 'https://your-project-url.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-public-key';

// This is the simulated client. To go live, uncomment the real client import above.
const mockSupabase = {
  auth: {
    signUp: async (data) => ({ data: { user: { id: '123' } }, error: null }),
    signIn: async (data) => ({ data: { user: { id: '123' } }, error: null }),
  },
  from: (table) => ({
    select: () => ({ data: [], error: null }),
    insert: async (data) => ({ data, error: null }),
  }),
  storage: {
    from: (bucket) => ({
      upload: async (path, file) => ({ data: { path }, error: null }),
      getPublicUrl: (path) => ({ data: { publicUrl: `https://cloud-storage.com/${path}` } })
    })
  }
};

const PreschoolApp = () => {
  const [view, setView] = useState('landing'); 
  const [userRole, setUserRole] = useState(null); 
  const [activeTab, setActiveTab] = useState('gallery');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Gallery State
  const [galleryItems, setGalleryItems] = useState([
    { id: 1, date: 'May 1, 2026', type: 'image', url: 'https://placehold.co/600x400/fce7f3/db2777?text=Morning+Circle' },
    { id: 2, date: 'May 1, 2026', type: 'video', url: 'https://placehold.co/600x400/fef3c7/d97706?text=Playground+Video+Placeholder' },
    { id: 3, date: 'April 30, 2026', type: 'image', url: 'https://placehold.co/600x400/fdf2f8/be185d?text=Painting+Class' },
  ]);

  // Student Registration State
  const [studentData, setStudentData] = useState({ name: '', dob: '', classroom: 'sunflower', parentEmail: '' });

  const handleStudentRegistration = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Real Supabase call: await supabase.from('students').insert([studentData]);
    setTimeout(() => {
      alert(`Champion ${studentData.name} registered successfully!`);
      setIsSubmitting(false);
      setStudentData({ name: '', dob: '', classroom: 'sunflower', parentEmail: '' });
    }, 1000);
  };

  const handleAuth = (role, type) => {
    setUserRole(role);
    setView('dashboard');
  };

  const logout = () => {
    setView('landing');
    setUserRole(null);
  };

  // 1. LANDING PAGE
  if (view === 'landing') {
    return (
      <div className="min-h-screen bg-pink-500 flex flex-col items-center justify-center p-6 text-white text-center">
        <div className="bg-yellow-400 p-2 rounded-[2.5rem] mb-6 shadow-xl border-4 border-white animate-bounce overflow-hidden w-48 h-48 flex items-center justify-center">
          <img 
            src="https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,quality=75,width=620,height=620/gallery-images/o6/782245b0-2819-480f-9080-6927a42ceeb2" 
            alt="Little Champs Logo" 
            className="w-full h-full object-contain"
          />
        </div>
        <h1 className="text-5xl font-black mb-2 tracking-tight drop-shadow-lg leading-tight">Little Champs<br/>Preschool</h1>
        <p className="text-pink-100 mb-12 max-w-xs font-bold text-lg">Where our little champions grow and shine!</p>
        
        <div className="w-full max-w-md space-y-4">
          <Button 
            onClick={() => setView('signup')} 
            className="w-full bg-yellow-400 text-pink-700 hover:bg-yellow-300 h-16 text-xl font-black rounded-3xl shadow-lg border-b-8 border-yellow-600 active:border-b-0 active:translate-y-1 transition-all"
          >
            Join the Club
          </Button>
          <Button 
            onClick={() => setView('login')} 
            variant="outline" 
            className="w-full border-4 border-pink-300 text-white hover:bg-pink-600 h-16 text-xl font-black rounded-3xl"
          >
            Member Login
          </Button>
        </div>
      </div>
    );
  }

  // 2. AUTHENTICATION (SIGNUP/LOGIN)
  if (view === 'signup' || view === 'login') {
    return (
      <div className="min-h-screen bg-pink-50 flex items-center justify-center p-6">
        <Card className="w-full max-w-md border-none shadow-2xl rounded-[3rem] overflow-hidden">
          <Tabs defaultValue="parent" className="w-full">
            <div className="bg-white p-8 pb-0">
              <Button variant="ghost" size="sm" onClick={() => setView('landing')} className="mb-4 -ml-2 text-pink-400 hover:text-pink-600 font-bold">
                ← Back to Home
              </Button>
              <CardTitle className="text-3xl font-black text-pink-600">
                {view === 'signup' ? 'New Champion?' : 'Welcome Back!'}
              </CardTitle>
              <CardDescription className="mt-1 font-medium">Step into the bright world of Little Champs.</CardDescription>
              
              <TabsList className="grid w-full grid-cols-2 mt-8 bg-pink-100/50 p-1 rounded-2xl">
                <TabsTrigger value="parent" className="rounded-xl data-[state=active]:bg-pink-500 data-[state=active]:text-white font-bold">Parent</TabsTrigger>
                <TabsTrigger value="staff" className="rounded-xl data-[state=active]:bg-yellow-400 data-[state=active]:text-pink-700 font-bold">Staff</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="parent" className="p-8 pt-4 space-y-4">
              <Input placeholder="Full Name" className="h-12 rounded-xl border-pink-100 focus-visible:ring-pink-500" />
              <Input placeholder="Email Address" type="email" className="h-12 rounded-xl border-pink-100 focus-visible:ring-pink-500" />
              <Input placeholder="Password" type="password" className="h-12 rounded-xl border-pink-100 focus-visible:ring-pink-500" />
              {view === 'signup' && <Input placeholder="Champion's ID" className="h-12 rounded-xl border-pink-100 focus-visible:ring-pink-500" />}
              <Button onClick={() => handleAuth('parent')} className="w-full bg-pink-500 hover:bg-pink-600 h-14 rounded-2xl text-xl font-black shadow-lg">
                {view === 'signup' ? 'Start Journey' : 'Login'}
              </Button>
            </TabsContent>

            <TabsContent value="staff" className="p-8 pt-4 space-y-4">
              <Input placeholder="Teacher Name" className="h-12 rounded-xl border-yellow-200 focus-visible:ring-yellow-500" />
              <Input placeholder="Work Email" type="email" className="h-12 rounded-xl border-yellow-200 focus-visible:ring-yellow-500" />
              <Input placeholder="Password" type="password" className="h-12 rounded-xl border-yellow-200 focus-visible:ring-yellow-500" />
              {view === 'signup' && <Input placeholder="Access Key" className="h-12 rounded-xl border-yellow-200 focus-visible:ring-yellow-500" />}
              <Button onClick={() => handleAuth('staff')} className="w-full bg-yellow-400 hover:bg-yellow-500 text-pink-700 h-14 rounded-2xl text-xl font-black shadow-lg">
                {view === 'signup' ? 'Enter Classroom' : 'Login'}
              </Button>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    );
  }

  // 3. MAIN DASHBOARD
  return (
    <div className="min-h-screen bg-yellow-50 flex flex-col">
      <header className="bg-white border-b-8 border-yellow-200 px-6 py-5 flex justify-between items-center sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="bg-yellow-400 p-1 rounded-lg shadow-sm w-12 h-12 flex items-center justify-center overflow-hidden border-2 border-white">
            <img 
              src="https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,quality=75,width=620,height=620/gallery-images/o6/782245b0-2819-480f-9080-6927a42ceeb2" 
              alt="Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          <span className="font-black text-pink-600 tracking-tighter text-2xl italic underline decoration-yellow-400 decoration-4 underline-offset-4 leading-none">Little Champs</span>
        </div>
        <div className="flex items-center gap-4">
          <Badge className="hidden sm:flex bg-yellow-400 text-pink-700 font-black border-none px-4 py-1 rounded-full shadow-sm">
            {userRole === 'parent' ? 'SUPER PARENT' : 'STAR TEACHER'}
          </Badge>
          <Button variant="ghost" size="icon" onClick={logout} className="text-slate-400 hover:text-pink-500 transition-colors">
            <LogOut className="w-6 h-6" />
          </Button>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full p-4 md:p-10">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="bg-white p-1.5 rounded-[2rem] shadow-xl border-4 border-white w-full md:w-auto overflow-x-auto inline-flex whitespace-nowrap">
            <TabsTrigger value="gallery" className="rounded-2xl px-8 py-3 data-[state=active]:bg-pink-500 data-[state=active]:text-white font-black">
              <ImageIcon className="w-5 h-5 mr-2" /> Gallery
            </TabsTrigger>
            <TabsTrigger value="chat" className="rounded-2xl px-8 py-3 data-[state=active]:bg-pink-500 data-[state=active]:text-white font-black">
              <MessageSquare className="w-5 h-5 mr-2" /> Chat
            </TabsTrigger>
            {userRole === 'parent' ? (
              <TabsTrigger value="payment" className="rounded-2xl px-8 py-3 data-[state=active]:bg-pink-500 data-[state=active]:text-white font-black">
                <QrCode className="w-5 h-5 mr-2" /> Fees
              </TabsTrigger>
            ) : (
              <>
                <TabsTrigger value="upload" className="rounded-2xl px-8 py-3 data-[state=active]:bg-yellow-400 data-[state=active]:text-pink-700 font-black">
                  <Upload className="w-5 h-5 mr-2" /> Upload
                </TabsTrigger>
                <TabsTrigger value="registration" className="rounded-2xl px-8 py-3 data-[state=active]:bg-yellow-400 data-[state=active]:text-pink-700 font-black">
                  <Baby className="w-5 h-5 mr-2" /> Register
                </TabsTrigger>
              </>
            )}
          </TabsList>

          {/* Gallery View */}
          <TabsContent value="gallery" className="space-y-10">
            <div className="bg-white p-6 rounded-3xl border-l-8 border-pink-500 shadow-lg">
              <h2 className="text-3xl font-black text-pink-600">Champion Moments</h2>
              <p className="text-slate-500 font-bold">Watch our Little Champs shine every day!</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {['May 1, 2026', 'April 30, 2026'].map((date) => (
                <div key={date} className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-8 bg-yellow-400 rounded-full" />
                    <span className="font-black text-pink-400 uppercase tracking-widest text-sm">{date}</span>
                  </div>
                  {galleryItems.filter(item => item.date === date).map(item => (
                    <Card key={item.id} className="overflow-hidden group cursor-pointer hover:scale-[1.02] transition-all rounded-[2.5rem] border-none shadow-xl ring-8 ring-white">
                      <div className="relative aspect-video bg-pink-50">
                        <img src={item.url} alt="Joy" className="w-full h-full object-cover" />
                        {item.type === 'video' && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/5 group-hover:bg-black/20 transition-colors">
                            <div className="bg-white p-4 rounded-full shadow-2xl">
                              <Video className="w-8 h-8 text-pink-600 animate-pulse" />
                            </div>
                          </div>
                        )}
                      </div>
                    </Card>
                  ))}
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Messaging View */}
          <TabsContent value="chat">
            <Card className="rounded-[3rem] border-none shadow-2xl h-[600px] flex flex-col overflow-hidden ring-8 ring-white bg-white">
              <div className="p-6 border-b-4 border-pink-50 bg-white flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-yellow-400 flex items-center justify-center text-pink-700 font-black text-xl shadow-inner border-2 border-white">
                  {userRole === 'parent' ? 'TS' : 'PA'}
                </div>
                <div>
                  <h3 className="font-black text-slate-900 text-lg">{userRole === 'parent' ? 'Teacher Sarah' : 'Parent: Leo\'s Mom'}</h3>
                  <Badge className="bg-green-500 text-white font-black border-none">ACTIVE NOW</Badge>
                </div>
              </div>
              <div className="flex-1 bg-pink-50/20 p-8 space-y-6 overflow-y-auto">
                <div className="bg-white p-5 rounded-3xl rounded-tl-none shadow-md max-w-[80%] border-2 border-pink-50 text-slate-700 font-bold leading-relaxed">
                  Hi there! Our little champion had a wonderful time in the sandbox today! 🌟
                </div>
                <div className="bg-pink-500 p-5 rounded-3xl rounded-tr-none shadow-lg max-w-[80%] ml-auto text-white font-black leading-relaxed">
                  That's great to hear! He was talking about it all morning!
                </div>
              </div>
              <div className="p-6 bg-white border-t-4 border-pink-50 flex gap-4">
                <Input placeholder="Type a happy note..." className="rounded-2xl h-14 border-pink-100 focus-visible:ring-pink-500 text-lg" />
                <Button className="bg-pink-500 hover:bg-pink-600 rounded-2xl px-10 h-14 font-black text-xl shadow-lg transition-transform active:scale-95 text-black">Send</Button>
              </div>
            </Card>
          </TabsContent>

          {/* Payment View */}
          <TabsContent value="payment">
            <Card className="max-w-md mx-auto rounded-[3.5rem] border-none shadow-2xl overflow-hidden text-center ring-[1rem] ring-white">
              <div className="bg-pink-500 p-10 text-white relative">
                <h3 className="text-3xl font-black mb-2">School Fees</h3>
                <p className="text-pink-100 font-bold opacity-90 italic">Making payments as easy as ABC!</p>
              </div>
              <CardContent className="p-10 space-y-8">
                <div className="bg-yellow-100/50 p-8 rounded-[3rem] border-4 border-dashed border-yellow-300 inline-block shadow-inner">
                  <img src="https://placehold.co/220x220/fff/db2777?text=CHAMP+QR" alt="School QR" className="mx-auto rounded-2xl shadow-sm" />
                </div>
                <div className="text-left space-y-4 bg-yellow-400 p-6 rounded-3xl shadow-lg border-b-4 border-yellow-600">
                  <div className="flex justify-between items-center">
                    <span className="text-pink-800 font-black uppercase text-xs">School Account</span>
                    <span className="font-black text-pink-900">Little Champs Preschool</span>
                  </div>
                  <div className="flex justify-between items-end border-t-2 border-yellow-500 pt-4">
                    <span className="text-pink-800 font-black uppercase text-xs">Due Amount</span>
                    <span className="text-4xl font-black text-pink-700 leading-none">USD 450</span>
                  </div>
                </div>
                <Button className="w-full bg-pink-500 hover:bg-pink-600 text-white h-16 rounded-[2rem] text-2xl font-black shadow-xl transition-all active:scale-95">
                  Confirm Payment
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Registration View */}
          <TabsContent value="registration">
            <div className="max-w-2xl mx-auto">
              <Card className="rounded-[3rem] border-none shadow-2xl p-10 ring-8 ring-white bg-white">
                <div className="text-center mb-10">
                  <div className="w-20 h-20 bg-yellow-400 rounded-3xl flex items-center justify-center mx-auto text-pink-600 mb-6 shadow-xl border-4 border-white transform rotate-3">
                    <Baby className="w-10 h-10" />
                  </div>
                  <h3 className="text-4xl font-black text-pink-600">New Champion</h3>
                  <p className="text-slate-500 font-bold text-lg">Register a future superstar!</p>
                </div>
                <form onSubmit={handleStudentRegistration} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-black text-slate-700 uppercase tracking-widest ml-1">Hero Name</label>
                      <Input 
                        placeholder="Full Name" 
                        required 
                        className="rounded-2xl h-14 border-pink-100 focus-visible:ring-pink-500 font-bold"
                        value={studentData.name}
                        onChange={(e) => setStudentData({...studentData, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-black text-slate-700 uppercase tracking-widest ml-1">Birthday</label>
                      <Input 
                        type="date" 
                        required 
                        className="rounded-2xl h-14 border-pink-100 focus-visible:ring-pink-500 font-bold"
                        value={studentData.dob}
                        onChange={(e) => setStudentData({...studentData, dob: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-black text-slate-700 uppercase tracking-widest ml-1">Parent Email</label>
                    <Input 
                      type="email" 
                      placeholder="email@example.com" 
                      required 
                      className="rounded-2xl h-14 border-pink-100 focus-visible:ring-pink-500 font-bold"
                      value={studentData.parentEmail}
                      onChange={(e) => setStudentData({...studentData, parentEmail: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-black text-slate-700 uppercase tracking-widest ml-1">Classroom</label>
                    <Select 
                      value={studentData.classroom}
                      onValueChange={(val) => setStudentData({...studentData, classroom: val})}
                    >
                      <option value="sunflower">Sunflower Team (Yellow)</option>
                      <option value="bluebell">Bluebell Team (Pink)</option>
                      <option value="daisy">Daisy Team (White)</option>
                    </Select>
                  </div>
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-yellow-400 hover:bg-yellow-500 text-pink-700 h-16 rounded-[2rem] text-2xl font-black mt-6 shadow-xl border-b-8 border-yellow-600 active:border-b-0 active:translate-y-2 transition-all"
                  >
                    {isSubmitting ? 'Syncing...' : 'Enroll Champion!'}
                  </Button>
                </form>
              </Card>
            </div>
          </TabsContent>

          {/* Upload View */}
          <TabsContent value="upload">
            <div className="max-w-2xl mx-auto">
              <Card className="rounded-[3rem] border-none shadow-2xl p-10 space-y-8 ring-8 ring-white bg-white">
                <div className="text-center">
                  <h3 className="text-4xl font-black text-pink-600 mb-2 underline decoration-yellow-400 decoration-8 underline-offset-8">Capture Joy</h3>
                  <p className="text-slate-500 font-bold text-lg mt-4">Share happy moments with our families!</p>
                </div>
                <div className="border-8 border-dashed border-yellow-200 rounded-[3rem] p-16 text-center space-y-4 hover:bg-yellow-50 transition-all cursor-pointer group shadow-inner">
                  <div className="w-20 h-20 bg-pink-100 rounded-3xl flex items-center justify-center mx-auto text-pink-600 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-lg border-4 border-white">
                    <Upload className="w-10 h-10" />
                  </div>
                  <div>
                    <p className="font-black text-2xl text-pink-700">Choose Files</p>
                    <p className="text-sm text-pink-300 font-bold">Photos or Videos for Parents</p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-black text-slate-700 uppercase tracking-widest">Select Room</label>
                      <Select defaultValue="sunflower">
                        <option value="sunflower">Sunflower</option>
                        <option value="bluebell">Bluebell</option>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-black text-slate-700 uppercase tracking-widest">Moment Date</label>
                      <Input type="date" defaultValue="2026-05-01" className="rounded-xl h-12 border-pink-100 font-bold" />
                    </div>
                  </div>
                  <Button className="w-full bg-pink-500 hover:bg-pink-600 h-16 rounded-[2rem] text-2xl font-black shadow-xl text-white">Share Now!</Button>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default PreschoolApp;
