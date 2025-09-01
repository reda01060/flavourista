'use client';

import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Calendar, Upload, FileText } from 'lucide-react';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { RootState } from '@/store/store';
import { updateProfile, logout } from '@/store/slices/auth-slice';
import { supabase } from '@/lib/supabase';
import { useTranslation } from '@/hooks/use-translation';
import { toast } from 'sonner';

export default function ProfilePage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const { t } = useTranslation();
  
  const [loading, setLoading] = useState(false);
  const [profileData, setProfileData] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    city: user?.city || '',
    age: user?.age || '',
  });

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/login');
      return;
    }
  }, [isAuthenticated, router]);

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase
        .from('users')
        .update({
          full_name: profileData.fullName,
          phone: profileData.phone,
          city: profileData.city,
          age: profileData.age ? parseInt(String(profileData.age)) : null,
        })
        .eq('id', user?.id);

      if (error) throw error;

      dispatch(updateProfile({
        fullName: profileData.fullName,
        phone: profileData.phone,
        city: profileData.city,
        age: profileData.age ? parseInt(String(profileData.age)) : undefined,
      }));

      toast.success('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleCertificationUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || user?.role !== 'chef') return;

    setLoading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}-certification.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from('certifications')
        .upload(fileName, file, { upsert: true });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('certifications')
        .getPublicUrl(fileName);

      const { error: updateError } = await supabase
        .from('users')
        .update({ certification_pdf_url: data.publicUrl })
        .eq('id', user.id);

      if (updateError) throw updateError;

      dispatch(updateProfile({ certificationPdfUrl: data.publicUrl }));
      toast.success('Certification uploaded successfully!');
    } catch (error) {
      console.error('Error uploading certification:', error);
      toast.error('Failed to upload certification');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    router.push('/');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <motion.div 
      className="min-h-screen bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <Header />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h1 className="text-3xl md:text-4xl font-bold">
              {t('navigation.profile')}
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Profile Card */}
              <Card className="lg:col-span-1">
                <CardHeader className="text-center">
                  <Avatar className="w-24 h-24 mx-auto mb-4">
                    <AvatarImage src={user?.avatar} />
                    <AvatarFallback>
                      {user?.fullName?.split(' ').map(n => n[0]).join('').toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <CardTitle>{user?.fullName}</CardTitle>
                  <p className="text-muted-foreground capitalize">{user?.role}</p>
                  {user?.role === 'chef' && user?.cateringName && (
                    <p className="text-sm font-medium text-primary">{user.cateringName}</p>
                  )}
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{user?.email}</span>
                  </div>
                  {user?.phone && (
                    <div className="flex items-center space-x-2 text-sm">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{user.phone}</span>
                    </div>
                  )}
                  {user?.city && (
                    <div className="flex items-center space-x-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{user.city}</span>
                    </div>
                  )}
                  {user?.age && (
                    <div className="flex items-center space-x-2 text-sm">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>{user.age} years old</span>
                    </div>
                  )}
                  
                  <Button
                    variant="destructive"
                    onClick={handleLogout}
                    className="w-full mt-6"
                  >
                    {t('auth.logout')}
                  </Button>
                </CardContent>
              </Card>

              {/* Profile Settings */}
              <div className="lg:col-span-2">
                <Tabs defaultValue="general" className="w-full">
                  <TabsList>
                    <TabsTrigger value="general">General</TabsTrigger>
                    {user?.role === 'chef' && (
                      <TabsTrigger value="chef">Chef Settings</TabsTrigger>
                    )}
                  </TabsList>

                  <TabsContent value="general" className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Personal Information</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <form onSubmit={handleProfileUpdate} className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="fullName">Full Name</Label>
                              <Input
                                id="fullName"
                                value={profileData.fullName}
                                onChange={(e) => setProfileData(prev => ({ ...prev, fullName: e.target.value }))}
                                required
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="email">Email</Label>
                              <Input
                                id="email"
                                type="email"
                                value={profileData.email}
                                disabled
                                className="bg-muted"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="phone">Phone</Label>
                              <Input
                                id="phone"
                                value={profileData.phone}
                                onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="city">City</Label>
                              <Input
                                id="city"
                                value={profileData.city}
                                onChange={(e) => setProfileData(prev => ({ ...prev, city: e.target.value }))}
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="age">Age</Label>
                            <Input
                              id="age"
                              type="number"
                              value={profileData.age}
                              onChange={(e) => setProfileData(prev => ({ ...prev, age: e.target.value }))}
                            />
                          </div>

                          <Button
                            type="submit"
                            disabled={loading}
                            className="gradient-bg text-white"
                          >
                            {loading ? 'Updating...' : 'Update Profile'}
                          </Button>
                        </form>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {user?.role === 'chef' && (
                    <TabsContent value="chef" className="space-y-6">
                      <Card>
                        <CardHeader>
                          <CardTitle>Chef Certification</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="certification">Upload Certification PDF</Label>
                            <div className="flex items-center space-x-2">
                              <Input
                                id="certification"
                                type="file"
                                accept=".pdf"
                                onChange={handleCertificationUpload}
                                disabled={loading}
                              />
                              <Upload className="h-4 w-4 text-muted-foreground" />
                            </div>
                            <p className="text-sm text-muted-foreground">
                              Upload your culinary certification or relevant documents (PDF only)
                            </p>
                          </div>

                          {user?.certificationPdfUrl && (
                            <div className="flex items-center space-x-2 p-3 bg-muted rounded-lg">
                              <FileText className="h-4 w-4 text-green-600" />
                              <span className="text-sm">Certification uploaded</span>
                              <Button
                                variant="outline"
                                size="sm"
                                asChild
                              >
                                <a
                                  href={user.certificationPdfUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  View PDF
                                </a>
                              </Button>
                            </div>
                          )}

                          <div className="space-y-2">
                            <Label>Chef Information</Label>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <Label className="text-sm text-muted-foreground">Catering Name</Label>
                                <p className="font-medium">{user?.cateringName}</p>
                              </div>
                              <div>
                                <Label className="text-sm text-muted-foreground">Specialty</Label>
                                <p className="font-medium">{user?.specialty}</p>
                              </div>
                              <div>
                                <Label className="text-sm text-muted-foreground">Experience</Label>
                                <p className="font-medium">{user?.experience} years</p>
                              </div>
                              <div>
                                <Label className="text-sm text-muted-foreground">Service Areas</Label>
                                <p className="font-medium">{user?.areas}</p>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>
                  )}
                </Tabs>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </motion.div>
  );
}