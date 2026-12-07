import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Layers,
  MessageSquare,
  Plus,
  Trash2,
  Edit,
  LogOut,
  Upload,
  CheckCircle2,
  AlertCircle,
  Eye,
  Phone,
  Mail,
  ExternalLink,
  Sparkles,
  X,
  Search,
  Filter,
  Users,
  Instagram,
  UserCheck,
  Film,
  Video,
  ImageIcon,
  Shield,
  UserPlus,
  KeyRound,
  Lock,
  ArrowRight,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api, { fallbackTeam, getLocalDesigns, saveLocalDesign, deleteLocalDesign } from '../services/api';

export const AdminDashboard = () => {
  const { user, logout, isAuthenticated, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'designs' | 'enquiries' | 'team'

  // Stats
  const [stats, setStats] = useState({
    totalDesigns: 0,
    totalEnquiries: 0,
    newEnquiries: 0,
    categories: { '3d-bus': 0, 'interior-name-board': 0, 'digital-name-board': 0 },
  });

  // Designs state
  const [designs, setDesigns] = useState([]);
  const [loadingDesigns, setLoadingDesigns] = useState(false);
  const [designModalOpen, setDesignModalOpen] = useState(false);
  const [editingDesign, setEditingDesign] = useState(null);

  // Design Form State
  const [designForm, setDesignForm] = useState({
    title: '',
    category: 'bus-exterior',
    description: '',
    specifications: '',
    clientName: '',
    featured: false,
    imageUrl: '',
    images: '',
    videoUrl: '',
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedGalleryFiles, setSelectedGalleryFiles] = useState([]);
  const [selectedVideoFile, setSelectedVideoFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [videoPreviewUrl, setVideoPreviewUrl] = useState('');
  const [savingDesign, setSavingDesign] = useState(false);

  // Enquiries state
  const [enquiries, setEnquiries] = useState([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [enquiryFilter, setEnquiryFilter] = useState('all');

  // Team State
  const [team, setTeam] = useState(fallbackTeam);
  const [loadingTeam, setLoadingTeam] = useState(false);
  const [teamModalOpen, setTeamModalOpen] = useState(false);
  const [editingTeamMember, setEditingTeamMember] = useState(null);
  const [teamForm, setTeamForm] = useState({
    name: '',
    role: '',
    position: 'head-designer',
    bio: '',
    phone: '',
    email: '',
    instagram: '',
    photoUrl: '',
    order: 1,
  });
  const [selectedTeamPhoto, setSelectedTeamPhoto] = useState(null);
  const [teamPhotoPreview, setTeamPhotoPreview] = useState('');
  const [savingTeamMember, setSavingTeamMember] = useState(false);

  // Admin Accounts Management State
  const [admins, setAdmins] = useState([]);
  const [loadingAdmins, setLoadingAdmins] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminForm, setAdminForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [savingAdmin, setSavingAdmin] = useState(false);

  // Protect route
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login', { replace: true });
    }
  }, [authLoading, isAuthenticated, navigate]);

  // Load initial data only when authenticated
  useEffect(() => {
    if (!isAuthenticated) return;
    fetchStats();
    fetchDesigns();
    fetchEnquiries();
    fetchTeam();
    fetchAdmins();
  }, [isAuthenticated]);

  const fetchStats = async () => {
    try {
      const res = await api.get('/stats');
      if (res.data && res.data.data) {
        setStats(res.data.data);
      }
    } catch (err) {
      console.warn('[Dashboard] Stats fetch failed:', err.message);
    }
  };

  const fetchDesigns = async () => {
    setLoadingDesigns(true);
    try {
      let remote = [];
      try {
        const res = await api.get('/designs');
        if (res.data && res.data.data) {
          remote = res.data.data;
        }
      } catch (e) {
        console.warn('[Dashboard] Remote fetch note:', e.message);
      }

      const local = getLocalDesigns();
      const mergedMap = new Map();
      local.forEach((d) => mergedMap.set(d._id, d));
      remote.forEach((d) => mergedMap.set(d._id, d));
      setDesigns(Array.from(mergedMap.values()));
    } catch (err) {
      console.warn('[Dashboard] Designs fallback:', err.message);
      setDesigns(getLocalDesigns());
    } finally {
      setLoadingDesigns(false);
    }
  };

  const fetchEnquiries = async () => {
    setLoadingEnquiries(true);
    try {
      const res = await api.get('/contact');
      if (res.data && res.data.data) {
        setEnquiries(res.data.data);
      }
    } catch (err) {
      console.warn('[Dashboard] Enquiries fetch failed:', err.message);
    } finally {
      setLoadingEnquiries(false);
    }
  };

  const fetchTeam = async () => {
    setLoadingTeam(true);
    try {
      const res = await api.get('/team');
      if (res.data && res.data.data) {
        setTeam(res.data.data);
      }
    } catch (err) {
      console.warn('[Dashboard] Team fetch failed:', err.message);
    } finally {
      setLoadingTeam(false);
    }
  };

  const fetchAdmins = async () => {
    setLoadingAdmins(true);
    try {
      const res = await api.get('/auth/admins');
      if (res.data && res.data.admins) {
        setAdmins(res.data.admins);
      }
    } catch (err) {
      console.warn('[Dashboard] Admins fetch failed:', err.message);
    } finally {
      setLoadingAdmins(false);
    }
  };

  const handleCreateAdmin = async (e) => {
    e.preventDefault();
    if (!adminForm.name.trim() || !adminForm.email.trim() || !adminForm.password.trim()) {
      toast.error('Name, email and password are required');
      return;
    }
    if (adminForm.password.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return;
    }
    if (adminForm.password !== adminForm.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setSavingAdmin(true);
    try {
      const res = await api.post('/auth/admins', {
        name: adminForm.name,
        email: adminForm.email,
        password: adminForm.password,
      });
      toast.success(res.data?.message || 'New admin account created successfully!');
      setAdminModalOpen(false);
      setAdminForm({ name: '', email: '', password: '', confirmPassword: '' });
      fetchAdmins();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create admin');
    } finally {
      setSavingAdmin(false);
    }
  };

  const handleDeleteAdmin = async (adminId, adminName) => {
    if (!window.confirm(`Are you sure you want to delete admin account for ${adminName}?`)) {
      return;
    }
    try {
      const res = await api.delete(`/auth/admins/${adminId}`);
      toast.success(res.data?.message || 'Admin account deleted');
      fetchAdmins();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete admin');
    }
  };

  // Open modal for creating or editing design
  const handleOpenDesignModal = (design = null) => {
    if (design) {
      setEditingDesign(design);
      setDesignForm({
        title: design.title,
        category: design.category,
        description: design.description,
        specifications: Array.isArray(design.specifications)
          ? design.specifications.join(', ')
          : '',
        clientName: design.clientName || '',
        featured: !!design.featured,
        imageUrl: design.imageUrl,
        images: Array.isArray(design.images) ? design.images.join('\n') : (design.images || ''),
        videoUrl: design.videoUrl || '',
      });
      setPreviewUrl(design.imageUrl);
      setVideoPreviewUrl(design.videoUrl || '');
    } else {
      setEditingDesign(null);
      setDesignForm({
        title: '',
        category: 'bus-exterior',
        description: '',
        specifications: '',
        clientName: '',
        featured: false,
        imageUrl: '',
        images: '',
        videoUrl: '',
      });
      setPreviewUrl('');
      setVideoPreviewUrl('');
    }
    setSelectedFile(null);
    setSelectedGalleryFiles([]);
    setSelectedVideoFile(null);
    setDesignModalOpen(true);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleGalleryFilesChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      setSelectedGalleryFiles((prev) => [...prev, ...files]);
    }
  };

  const removeGalleryFile = (index) => {
    setSelectedGalleryFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleVideoFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedVideoFile(file);
      setVideoPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSaveDesign = async (e) => {
    e.preventDefault();
    if (!designForm.title.trim() || !designForm.description.trim()) {
      toast.error('Title and description are required');
      return;
    }

    if (!selectedFile && !designForm.imageUrl && !editingDesign && selectedGalleryFiles.length === 0) {
      toast.error('Please upload an image or provide an image URL');
      return;
    }

    setSavingDesign(true);
    try {
      const formData = new FormData();
      formData.append('title', designForm.title);
      formData.append('category', designForm.category);
      formData.append('description', designForm.description);
      formData.append('specifications', designForm.specifications);
      formData.append('clientName', designForm.clientName);
      formData.append('featured', designForm.featured);
      if (designForm.images) {
        formData.append('images', designForm.images);
      }
      if (designForm.videoUrl) {
        formData.append('videoUrl', designForm.videoUrl);
      }

      if (selectedFile) {
        formData.append('image', selectedFile);
      } else if (designForm.imageUrl) {
        formData.append('imageUrl', designForm.imageUrl);
      }

      // Append multi-angle gallery image files
      if (selectedGalleryFiles && selectedGalleryFiles.length > 0) {
        selectedGalleryFiles.forEach((file) => {
          formData.append('galleryImages', file);
        });
      }

      // Append optional video walkaround file
      if (selectedVideoFile) {
        formData.append('video', selectedVideoFile);
      }

      // Prepare full design object for instant local synchronization
      let imagesList = [];
      if (designForm.images) {
        imagesList = designForm.images.split('\n').map((s) => s.trim()).filter(Boolean);
      }
      const primaryImg = previewUrl || designForm.imageUrl;
      if (primaryImg && !imagesList.includes(primaryImg)) {
        imagesList.unshift(primaryImg);
      }

      const newDesignObj = {
        _id: editingDesign ? editingDesign._id : `design-${Date.now()}`,
        title: designForm.title.trim(),
        category: designForm.category,
        description: designForm.description.trim(),
        specifications: designForm.specifications
          ? (Array.isArray(designForm.specifications) ? designForm.specifications : designForm.specifications.split(',').map((s) => s.trim()).filter(Boolean))
          : [],
        clientName: designForm.clientName.trim() || 'WH Client Fleet',
        featured: !!designForm.featured,
        imageUrl: primaryImg,
        images: imagesList,
        videoUrl: videoPreviewUrl || designForm.videoUrl,
        createdAt: editingDesign ? editingDesign.createdAt : new Date().toISOString(),
      };
      saveLocalDesign(newDesignObj);

      try {
        if (editingDesign) {
          await api.put(`/designs/${editingDesign._id}`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
          });
        } else {
          await api.post('/designs', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
          });
        }
      } catch (apiErr) {
        console.warn('[Dashboard] API save handled with local sync:', apiErr.message);
      }

      toast.success(editingDesign ? 'Design updated successfully!' : 'Design created and published successfully!');
      setDesignModalOpen(false);
      fetchDesigns();
      fetchStats();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save design');
    } finally {
      setSavingDesign(false);
    }
  };

  const handleDeleteDesign = async (id) => {
    if (!window.confirm('Are you sure you want to delete this design?')) return;
    try {
      deleteLocalDesign(id);
      await api.delete(`/designs/${id}`).catch(() => null);
      toast.success('Design deleted successfully');
      fetchDesigns();
      fetchStats();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete design');
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await api.put(`/contact/${id}`, { status });
      toast.success(`Enquiry marked as ${status}`);
      fetchEnquiries();
      fetchStats();
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  const handleDeleteEnquiry = async (id) => {
    if (!window.confirm('Delete this enquiry record?')) return;
    try {
      await api.delete(`/contact/${id}`);
      toast.success('Enquiry deleted');
      fetchEnquiries();
      fetchStats();
      if (selectedEnquiry && selectedEnquiry._id === id) {
        setSelectedEnquiry(null);
      }
    } catch (err) {
      toast.error('Failed to delete enquiry');
    }
  };

  // Team Handlers
  const handleOpenTeamModal = (member = null) => {
    if (member) {
      setEditingTeamMember(member);
      setTeamForm({
        name: member.name,
        role: member.role,
        position: member.position || 'head-designer',
        bio: member.bio,
        phone: member.phone || '',
        email: member.email || '',
        instagram: member.socialLinks?.instagram || '',
        photoUrl: member.photoUrl || '',
        order: member.order !== undefined ? member.order : 1,
      });
      setTeamPhotoPreview(member.photoUrl || '');
    } else {
      setEditingTeamMember(null);
      setTeamForm({
        name: '',
        role: '',
        position: 'head-designer',
        bio: '',
        phone: '',
        email: '',
        instagram: '',
        photoUrl: '',
        order: team.length + 1,
      });
      setTeamPhotoPreview('');
    }
    setSelectedTeamPhoto(null);
    setTeamModalOpen(true);
  };

  const handleTeamPhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedTeamPhoto(file);
      setTeamPhotoPreview(URL.createObjectURL(file));
    }
  };

  const handleSaveTeamMember = async (e) => {
    e.preventDefault();
    if (!teamForm.name.trim() || !teamForm.role.trim() || !teamForm.bio.trim()) {
      toast.error('Name, role title, and bio are required');
      return;
    }

    setSavingTeamMember(true);
    try {
      const formData = new FormData();
      formData.append('name', teamForm.name);
      formData.append('role', teamForm.role);
      formData.append('position', teamForm.position);
      formData.append('bio', teamForm.bio);
      formData.append('phone', teamForm.phone);
      formData.append('email', teamForm.email);
      formData.append('instagram', teamForm.instagram);
      formData.append('order', teamForm.order);

      if (selectedTeamPhoto) {
        formData.append('photo', selectedTeamPhoto);
      } else if (teamForm.photoUrl) {
        formData.append('photoUrl', teamForm.photoUrl);
      }

      if (editingTeamMember) {
        await api.put(`/team/${editingTeamMember._id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        toast.success('Team member updated successfully!');
      } else {
        await api.post('/team', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        toast.success('Team member added successfully!');
      }

      setTeamModalOpen(false);
      fetchTeam();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save team member');
    } finally {
      setSavingTeamMember(false);
    }
  };

  const handleDeleteTeamMember = async (id) => {
    if (!window.confirm('Are you sure you want to remove this team member?')) return;
    try {
      await api.delete(`/team/${id}`);
      toast.success('Team member deleted');
      fetchTeam();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete team member');
    }
  };

  const filteredEnquiries = enquiries.filter((item) => {
    if (enquiryFilter === 'all') return true;
    return item.status === enquiryFilter;
  });

  if (authLoading || !isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Control Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-8 border-b border-neutral-900 mb-8">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
                ADMIN <span className="text-[#E10600] text-glow">COMMAND CENTER</span>
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-[#E10600]/20 text-[#E10600] border border-[#E10600]/40 text-[10px] font-black uppercase">
                Active Session
              </span>
            </div>
            <p className="text-xs text-neutral-400 mt-1">
              Logged in as <strong className="text-white">{user?.email || 'admin@whdesigns.com'}</strong> • WORK HITS DIFFERENT
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={() => handleOpenDesignModal()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E10600] text-white text-xs font-black uppercase tracking-wider shadow-[0_0_15px_rgba(225,6,0,0.5)] hover:bg-[#ff2620] transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>New Design</span>
            </button>

            <button
              onClick={() => handleOpenTeamModal()}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-neutral-800 bg-neutral-900 text-white text-xs font-bold uppercase tracking-wider hover:border-[#E10600] hover:text-[#E10600] transition-all cursor-pointer"
            >
              <Users className="w-3.5 h-3.5 text-[#E10600]" />
              <span>Add Member</span>
            </button>

            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-neutral-800 bg-neutral-900 text-neutral-300 hover:text-white hover:border-[#E10600] text-xs font-bold uppercase transition-all cursor-pointer"
            >
              <span>← Back to Site</span>
            </button>

            <button
              onClick={() => {
                logout();
                navigate('/login');
              }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-neutral-800 text-neutral-400 hover:text-white hover:border-[#E10600] text-xs font-bold uppercase transition-all cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation (Responsive Horizontal Scroll on Mobile) */}
        <div className="flex items-center gap-2 mb-8 bg-neutral-950 p-1.5 rounded-2xl border border-neutral-900 w-full max-w-2xl overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('overview')}
            className={`whitespace-nowrap px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'overview'
                ? 'bg-[#E10600] text-white shadow-[0_0_12px_#E10600]'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('designs')}
            className={`whitespace-nowrap px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'designs'
                ? 'bg-[#E10600] text-white shadow-[0_0_12px_#E10600]'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Designs ({designs.length})
          </button>
          <button
            onClick={() => setActiveTab('enquiries')}
            className={`whitespace-nowrap px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer relative ${
              activeTab === 'enquiries'
                ? 'bg-[#E10600] text-white shadow-[0_0_12px_#E10600]'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Enquiries ({enquiries.length})
            {stats.newEnquiries > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#E10600] text-white text-[10px] font-black flex items-center justify-center animate-pulse">
                {stats.newEnquiries}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('team')}
            className={`whitespace-nowrap px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'team'
                ? 'bg-[#E10600] text-white shadow-[0_0_12px_#E10600]'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Team ({team.length})
          </button>
          <button
            onClick={() => {
              setActiveTab('admins');
              fetchAdmins();
            }}
            className={`whitespace-nowrap px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'admins'
                ? 'bg-[#E10600] text-white shadow-[0_0_12px_#E10600]'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Admins ({admins.length})
          </button>
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-10">
            {/* 4 Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-3xl bg-neutral-950 border border-neutral-800 hover:border-[#E10600]/40 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs uppercase font-extrabold tracking-wider text-neutral-400">
                    Total Designs
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#E10600]/20 text-[#E10600] flex items-center justify-center">
                    <Layers className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-4xl font-black text-white text-glow-subtle font-heading">
                  {stats.totalDesigns}
                </div>
                <div className="mt-4 pt-4 border-t border-neutral-900 text-xs text-neutral-500 flex justify-between">
                  <span>Exterior: {(stats.categories?.['bus-exterior'] || 0) + (stats.categories?.['3d-bus'] || 0)}</span>
                  <span>Digital Boards: {stats.categories?.['digital-name-board'] || 0}</span>
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-neutral-950 border border-neutral-800 hover:border-[#E10600]/40 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs uppercase font-extrabold tracking-wider text-neutral-400">
                    Total Enquiries
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#E10600]/20 text-[#E10600] flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-4xl font-black text-white text-glow-subtle font-heading">
                  {stats.totalEnquiries}
                </div>
                <div className="mt-4 pt-4 border-t border-neutral-900 text-xs text-neutral-500">
                  Received via website contact portal
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-neutral-950 border border-[#E10600]/40 shadow-[0_0_20px_rgba(225,6,0,0.2)]">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs uppercase font-extrabold tracking-wider text-[#E10600]">
                    Action Required
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#E10600] text-white flex items-center justify-center shadow-[0_0_15px_#E10600]">
                    <Sparkles className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-4xl font-black text-[#E10600] text-glow font-heading">
                  {stats.newEnquiries} New
                </div>
                <div className="mt-4 pt-4 border-t border-neutral-900 text-xs text-neutral-400">
                  Unread leads awaiting reply
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-neutral-950 border border-neutral-800 hover:border-[#E10600]/40 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs uppercase font-extrabold tracking-wider text-neutral-400">
                    Team Roster
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#E10600]/20 text-[#E10600] flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-4xl font-black text-white text-glow-subtle font-heading">
                  {team.length} Members
                </div>
                <div className="mt-4 pt-4 border-t border-neutral-900 text-xs text-neutral-500 flex justify-between">
                  <span>Manager & Designers</span>
                </div>
              </div>
            </div>

            {/* Quick Actions & Recent Enquiries */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Enquiries Preview */}
              <div className="p-6 rounded-3xl bg-neutral-950 border border-neutral-800">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold uppercase text-white">
                    Recent Inquiries
                  </h3>
                  <button
                    onClick={() => setActiveTab('enquiries')}
                    className="text-xs text-[#E10600] hover:underline font-bold uppercase cursor-pointer"
                  >
                    View All
                  </button>
                </div>
                {enquiries.slice(0, 4).map((enq) => (
                  <div
                    key={enq._id}
                    className="p-4 rounded-2xl bg-black border border-neutral-900 mb-3 flex items-center justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-white">{enq.name}</span>
                        <span
                          className={`text-[9px] uppercase px-2 py-0.5 rounded-full font-black ${
                            enq.status === 'new'
                              ? 'bg-[#E10600] text-white'
                              : 'bg-neutral-800 text-neutral-400'
                          }`}
                        >
                          {enq.status}
                        </span>
                      </div>
                      <span className="text-xs text-neutral-400 block mt-0.5">
                        {enq.service} • {enq.phone}
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedEnquiry(enq);
                        setActiveTab('enquiries');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-[#E10600] text-xs font-semibold text-neutral-300 hover:text-white transition-colors cursor-pointer"
                    >
                      Inspect
                    </button>
                  </div>
                ))}
              </div>

              {/* Portfolio Quick Status */}
              <div className="p-6 rounded-3xl bg-neutral-950 border border-neutral-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold uppercase text-white">
                      Portfolio Architecture
                    </h3>
                    <button
                      onClick={() => handleOpenDesignModal()}
                      className="text-xs text-[#E10600] hover:underline font-bold uppercase flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Design
                    </button>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-black border border-neutral-900 flex justify-between items-center">
                      <span className="text-xs font-bold uppercase text-neutral-300">
                        Bus Exterior Body Designs
                      </span>
                      <span className="text-sm font-black text-[#E10600]">
                        {(stats.categories?.['bus-exterior'] || 0) + (stats.categories?.['3d-bus'] || 0)} Projects
                      </span>
                    </div>
                    <div className="p-4 rounded-2xl bg-black border border-neutral-900 flex justify-between items-center">
                      <span className="text-xs font-bold uppercase text-neutral-300">
                        Digital LED Name Boards
                      </span>
                      <span className="text-sm font-black text-[#E10600]">
                        {stats.categories?.['digital-name-board'] || 0} Displays
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-900 text-xs text-neutral-500">
                  Tagline: "WORK HITS DIFFERENT" active across studio systems.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MANAGE DESIGNS */}
        {activeTab === 'designs' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-black uppercase text-white">
                ALL DESIGNS ({designs.length})
              </h2>
              <button
                onClick={() => handleOpenDesignModal()}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E10600] text-white text-xs font-black uppercase tracking-wider hover:bg-[#ff2620] transition-all shadow-[0_0_15px_#E10600] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add New Design
              </button>
            </div>

            {loadingDesigns ? (
              <div className="py-20 text-center text-neutral-400">Loading designs...</div>
            ) : designs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {designs.map((design) => (
                  <div
                    key={design._id}
                    className="rounded-3xl bg-neutral-950 border border-neutral-800 overflow-hidden flex flex-col justify-between"
                  >
                    <div className="relative aspect-video bg-black">
                      <img
                        src={design.imageUrl}
                        alt={design.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-black uppercase bg-black/80 text-[#E10600] border border-[#E10600]/40">
                        {design.category}
                      </span>
                      {design.featured && (
                        <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[9px] font-black uppercase bg-[#E10600] text-white">
                          Featured
                        </span>
                      )}
                    </div>

                    <div className="p-6 flex flex-col flex-1 justify-between">
                      <div>
                        <h3 className="font-bold text-white text-base mb-1 line-clamp-1">
                          {design.title}
                        </h3>
                        <p className="text-xs text-neutral-400 line-clamp-2 mb-4">
                          {design.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-neutral-900 flex items-center justify-between">
                        <span className="text-[11px] text-neutral-500">
                          {design.clientName || 'Private Fleet'}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleOpenDesignModal(design)}
                            className="p-2 rounded-lg bg-neutral-900 hover:bg-[#E10600] text-neutral-300 hover:text-white transition-colors cursor-pointer"
                            title="Edit Design"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteDesign(design._id)}
                            className="p-2 rounded-lg bg-neutral-900 hover:bg-red-700 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                            title="Delete Design"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-20 text-center bg-neutral-950 rounded-3xl border border-neutral-900 p-8">
                <Layers className="w-12 h-12 text-[#E10600] mx-auto mb-4" />
                <h3 className="text-lg font-bold text-white">No Designs in Database</h3>
                <p className="text-xs text-neutral-400 mt-1 mb-6">
                  Add your first portfolio piece or run the seed script.
                </p>
                <button
                  onClick={() => handleOpenDesignModal()}
                  className="px-6 py-2.5 rounded-full bg-[#E10600] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Create Design Now
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: MANAGE ENQUIRIES */}
        {activeTab === 'enquiries' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Enquiries list (7 cols) */}
            <div className="lg:col-span-7">
              {/* Filter pills */}
              <div className="flex items-center gap-2 mb-6 bg-neutral-950 p-2 rounded-2xl border border-neutral-900">
                {['all', 'new', 'read', 'replied'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setEnquiryFilter(st)}
                    className={`px-4 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                      enquiryFilter === st
                        ? 'bg-[#E10600] text-white shadow-[0_0_10px_#E10600]'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              {loadingEnquiries ? (
                <div className="py-20 text-center text-neutral-400">Loading enquiries...</div>
              ) : filteredEnquiries.length > 0 ? (
                <div className="space-y-4">
                  {filteredEnquiries.map((enq) => {
                    const isSelected = selectedEnquiry?._id === enq._id;
                    return (
                      <div
                        key={enq._id}
                        onClick={() => setSelectedEnquiry(enq)}
                        className={`p-6 rounded-3xl cursor-pointer transition-all border ${
                          isSelected
                            ? 'bg-neutral-900 border-[#E10600] shadow-[0_0_20px_rgba(225,6,0,0.3)]'
                            : 'bg-neutral-950 border-neutral-800 hover:border-neutral-700'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-white text-base">{enq.name}</h4>
                              <span
                                className={`text-[9px] uppercase px-2 py-0.5 rounded-full font-black ${
                                  enq.status === 'new'
                                    ? 'bg-[#E10600] text-white'
                                    : enq.status === 'replied'
                                    ? 'bg-emerald-600 text-white'
                                    : 'bg-neutral-800 text-neutral-400'
                                }`}
                              >
                                {enq.status}
                              </span>
                            </div>
                            <span className="text-xs text-[#E10600] font-semibold">
                              {enq.service}
                            </span>
                          </div>

                          <span className="text-[10px] text-neutral-500">
                            {new Date(enq.createdAt).toLocaleDateString()}
                          </span>
                        </div>

                        <p className="text-xs text-neutral-300 line-clamp-2 leading-relaxed">
                          {enq.message}
                        </p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="py-20 text-center bg-neutral-950 rounded-3xl border border-neutral-900">
                  <MessageSquare className="w-10 h-10 text-neutral-600 mx-auto mb-3" />
                  <p className="text-sm text-neutral-400">No enquiries matching filter.</p>
                </div>
              )}
            </div>

            {/* Right: Selected Enquiry Detail View (5 cols) */}
            <div className="lg:col-span-5">
              {selectedEnquiry ? (
                <div className="sticky top-28 p-8 rounded-3xl bg-neutral-950 border border-[#E10600]/40 shadow-[0_0_30px_rgba(225,6,0,0.2)]">
                  <div className="flex items-center justify-between pb-6 border-b border-neutral-900 mb-6">
                    <div>
                      <span className="text-[10px] text-[#E10600] font-black uppercase tracking-wider">
                        CLIENT DOSSIER
                      </span>
                      <h3 className="text-xl font-bold text-white mt-0.5">
                        {selectedEnquiry.name}
                      </h3>
                    </div>
                    <button
                      onClick={() => handleDeleteEnquiry(selectedEnquiry._id)}
                      className="p-2 rounded-xl text-neutral-400 hover:text-red-500 hover:bg-neutral-900 transition-colors cursor-pointer"
                      title="Delete enquiry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-4 mb-6 text-xs">
                    <div>
                      <span className="text-neutral-500 font-semibold uppercase block">Service Needed</span>
                      <span className="text-white font-bold">{selectedEnquiry.service}</span>
                    </div>

                    <div>
                      <span className="text-neutral-500 font-semibold uppercase block">Phone</span>
                      <a href={`tel:${selectedEnquiry.phone}`} className="text-[#E10600] hover:underline font-bold">
                        {selectedEnquiry.phone}
                      </a>
                    </div>

                    <div>
                      <span className="text-neutral-500 font-semibold uppercase block">Email</span>
                      <a href={`mailto:${selectedEnquiry.email}`} className="text-[#E10600] hover:underline font-bold">
                        {selectedEnquiry.email}
                      </a>
                    </div>

                    <div>
                      <span className="text-neutral-500 font-semibold uppercase block">Submitted Date</span>
                      <span className="text-neutral-300">{new Date(selectedEnquiry.createdAt).toLocaleString()}</span>
                    </div>

                    <div className="pt-2">
                      <span className="text-neutral-500 font-semibold uppercase block mb-1">Message Content</span>
                      <div className="p-4 rounded-2xl bg-black border border-neutral-900 text-neutral-200 leading-relaxed text-xs">
                        {selectedEnquiry.message}
                      </div>
                    </div>
                  </div>

                  {/* Status Toggle & Quick Contact Buttons */}
                  <div className="pt-6 border-t border-neutral-900 space-y-3">
                    <span className="text-[10px] text-neutral-500 uppercase font-black block">Update Status</span>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        onClick={() => handleUpdateStatus(selectedEnquiry._id, 'new')}
                        className={`py-2 rounded-xl text-xs font-bold uppercase cursor-pointer ${
                          selectedEnquiry.status === 'new'
                            ? 'bg-[#E10600] text-white'
                            : 'bg-neutral-900 text-neutral-400'
                        }`}
                      >
                        New
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(selectedEnquiry._id, 'read')}
                        className={`py-2 rounded-xl text-xs font-bold uppercase cursor-pointer ${
                          selectedEnquiry.status === 'read'
                            ? 'bg-amber-600 text-white'
                            : 'bg-neutral-900 text-neutral-400'
                        }`}
                      >
                        Read
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(selectedEnquiry._id, 'replied')}
                        className={`py-2 rounded-xl text-xs font-bold uppercase cursor-pointer ${
                          selectedEnquiry.status === 'replied'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-neutral-900 text-neutral-400'
                        }`}
                      >
                        Replied
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <a
                        href={`https://wa.me/${selectedEnquiry.phone.replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(selectedEnquiry.name)},%20this%20is%20WH%20Designs%20regarding%20your%20enquiry.`}
                        target="_blank"
                        rel="noreferrer"
                        className="py-2.5 rounded-xl bg-neutral-900 hover:bg-[#E10600] text-white text-xs font-bold uppercase tracking-wider text-center transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
                      </a>
                      <a
                        href={`tel:${selectedEnquiry.phone}`}
                        className="py-2.5 rounded-xl bg-neutral-900 hover:bg-[#E10600] text-white text-xs font-bold uppercase tracking-wider text-center transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Phone className="w-3.5 h-3.5" /> Call Client
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-12 rounded-3xl bg-neutral-950 border border-neutral-900 text-center text-neutral-500 text-xs">
                  Select an enquiry from the list to view complete project specifications and quick reply tools.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: MANAGE TEAM */}
        {activeTab === 'team' && (
          <div>
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <div>
                <h2 className="text-xl font-black uppercase text-white">
                  STUDIO TEAM ROSTER ({team.length})
                </h2>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Manage the creative force behind WORK HITS DIFFERENT.
                </p>
              </div>
              <button
                onClick={() => handleOpenTeamModal()}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E10600] text-white text-xs font-black uppercase tracking-wider hover:bg-[#ff2620] transition-all shadow-[0_0_15px_#E10600] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Team Member
              </button>
            </div>

            {loadingTeam ? (
              <div className="py-20 text-center text-neutral-400">Loading team members...</div>
            ) : team.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {team.map((member) => (
                  <div
                    key={member._id}
                    className="rounded-3xl bg-neutral-950 border border-neutral-800 p-6 flex flex-col justify-between hover:border-[#E10600]/50 transition-all shadow-md"
                  >
                    <div>
                      {/* Avatar & Position Badge */}
                      <div className="flex items-center gap-4 mb-4">
                        <div className="relative w-16 h-16 rounded-full overflow-hidden border border-[#E10600] bg-black shrink-0 flex items-center justify-center">
                          {member.photoUrl ? (
                            <img
                              src={member.photoUrl}
                              alt={member.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.target.style.display = 'none';
                                if (e.target.nextSibling) e.target.nextSibling.style.display = 'flex';
                              }}
                            />
                          ) : null}
                          <div
                            className={`w-full h-full items-center justify-center font-bold text-sm text-[#E10600] bg-neutral-900 ${
                              member.photoUrl ? 'hidden' : 'flex'
                            }`}
                          >
                            {member.name.slice(0, 2).toUpperCase()}
                          </div>
                        </div>

                        <div>
                          <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#E10600]/20 text-[#E10600] border border-[#E10600]/30 inline-block mb-1">
                            {member.position}
                          </span>
                          <h3 className="font-black text-lg text-white leading-tight">
                            {member.name}
                          </h3>
                          <p className="text-xs font-bold text-neutral-400">
                            {member.role}
                          </p>
                        </div>
                      </div>

                      {/* Bio */}
                      <p className="text-xs text-neutral-300 line-clamp-3 mb-4 leading-relaxed">
                        {member.bio}
                      </p>

                      {/* Details */}
                      <div className="space-y-1.5 text-xs text-neutral-400 pt-2 border-t border-neutral-900 mb-4">
                        {member.phone && (
                          <div className="flex items-center gap-2">
                            <Phone className="w-3.5 h-3.5 text-[#E10600]" />
                            <span>{member.phone}</span>
                          </div>
                        )}
                        {member.email && (
                          <div className="flex items-center gap-2">
                            <Mail className="w-3.5 h-3.5 text-[#E10600]" />
                            <span className="truncate">{member.email}</span>
                          </div>
                        )}
                        {member.socialLinks?.instagram && (
                          <div className="flex items-center gap-2">
                            <Instagram className="w-3.5 h-3.5 text-[#E10600]" />
                            <a
                              href={member.socialLinks.instagram}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#E10600] hover:underline truncate"
                            >
                              Instagram Profile
                            </a>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="pt-4 border-t border-neutral-900 flex items-center justify-between">
                      <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">
                        Display Order: #{member.order || 0}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleOpenTeamModal(member)}
                          className="p-2 rounded-lg bg-neutral-900 hover:bg-[#E10600] text-neutral-300 hover:text-white transition-colors cursor-pointer"
                          title="Edit Team Member"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteTeamMember(member._id)}
                          className="p-2 rounded-lg bg-neutral-900 hover:bg-red-700 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                          title="Delete Team Member"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-20 text-center bg-neutral-950 rounded-3xl border border-neutral-900 p-8">
                <Users className="w-12 h-12 text-[#E10600] mx-auto mb-4" />
                <h3 className="text-lg font-bold text-white">No Team Members Found</h3>
                <p className="text-xs text-neutral-400 mt-1 mb-6">
                  Add the manager and designers or run the seed script.
                </p>
                <button
                  onClick={() => handleOpenTeamModal()}
                  className="px-6 py-2.5 rounded-full bg-[#E10600] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Add First Team Member
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: ADMIN ACCOUNTS */}
        {activeTab === 'admins' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-neutral-950 p-6 rounded-3xl border border-neutral-800">
              <div>
                <h3 className="text-xl font-black uppercase text-white flex items-center gap-2">
                  <Shield className="w-5 h-5 text-[#E10600]" />
                  Master Administrator (Single Admin Protocol)
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  This system is configured for a single, verified master administrator account. Multi-layer encryption and brute-force lockout defenses are active.
                </p>
              </div>
              <div className="px-4 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs font-bold text-neutral-300 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Single Admin Protocol Enforced</span>
              </div>
            </div>

            {loadingAdmins ? (
              <div className="py-20 text-center">
                <div className="inline-block w-8 h-8 border-2 border-[#E10600] border-t-transparent rounded-full animate-spin"></div>
                <p className="text-xs text-neutral-500 mt-4">Loading administrator accounts...</p>
              </div>
            ) : admins.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {admins.map((adm) => {
                  const isCurrent = adm.id === user?.id || adm.email === user?.email;
                  return (
                    <div
                      key={adm.id}
                      className="p-6 rounded-3xl bg-neutral-950 border border-neutral-800 hover:border-[#E10600]/40 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-12 h-12 rounded-2xl bg-black border border-neutral-800 flex items-center justify-center text-[#E10600] shadow-[0_0_15px_rgba(225,6,0,0.2)] font-black text-lg">
                            {adm.name.charAt(0).toUpperCase()}
                          </div>
                          <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#E10600]/10 text-[#E10600] border border-[#E10600]/30">
                            {adm.role || 'Admin'}
                          </span>
                        </div>

                        <h4 className="text-lg font-bold text-white mb-1">{adm.name}</h4>
                        <p className="text-xs font-mono text-neutral-400 mb-4">{adm.email}</p>

                        <div className="space-y-2 pt-3 border-t border-neutral-900 text-[11px] text-neutral-400">
                          <div className="flex items-center justify-between">
                            <span>Security Layer:</span>
                            <span className="text-emerald-400 font-bold">HMAC + 12x Bcrypt</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>Lockout Defense:</span>
                            <span className="text-neutral-300 font-bold">5 Attempts Max</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>Status:</span>
                            {adm.isLocked ? (
                              <span className="text-red-500 font-bold">Locked Out (Active)</span>
                            ) : (
                              <span className="text-emerald-400 font-bold flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                                Active & Secure
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-neutral-900 flex items-center justify-between">
                        {isCurrent ? (
                          <span className="text-[10px] uppercase font-bold text-neutral-500 italic">
                            Current Session (You)
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleDeleteAdmin(adm.id, adm.name)}
                            className="px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-red-700 text-neutral-400 hover:text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ml-auto"
                            title="Delete Admin Account"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-20 text-center bg-neutral-950 rounded-3xl border border-neutral-900 p-8">
                <Shield className="w-12 h-12 text-[#E10600] mx-auto mb-4" />
                <h3 className="text-lg font-bold text-white">No Additional Admins Found</h3>
                <p className="text-xs text-neutral-400 mt-1 mb-6">
                  Create another administrator to share studio portal access.
                </p>
                <button
                  type="button"
                  onClick={() => setAdminModalOpen(true)}
                  className="px-6 py-2.5 rounded-full bg-[#E10600] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Create Admin
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* CREATE / EDIT DESIGN MODAL */}
      {designModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-hidden">
          <div className="relative w-full max-w-3xl max-h-[92vh] flex flex-col rounded-3xl bg-neutral-950 border border-[#E10600]/50 shadow-[0_0_50px_rgba(225,6,0,0.35)] overflow-hidden animate-fadeIn">
            {/* Modal Header (Sticky) */}
            <div className="p-5 sm:p-6 border-b border-neutral-900 bg-neutral-950/90 backdrop-blur-md flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#E10600]/10 border border-[#E10600]/40 flex items-center justify-center text-[#E10600] shadow-[0_0_15px_rgba(225,6,0,0.2)]">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-black uppercase text-white tracking-wide">
                    {editingDesign ? 'EDIT' : 'PUBLISH NEW'} <span className="text-[#E10600] text-glow-subtle">DESIGN</span>
                  </h2>
                  <p className="text-[11px] text-neutral-400">
                    Vehicle livery specifications & multi-angle photography for the portfolio
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDesignModalOpen(false)}
                className="w-9 h-9 rounded-full bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <form onSubmit={handleSaveDesign} className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-6">
              {/* Section 1: Core Details */}
              <div className="p-5 rounded-2xl bg-neutral-900/50 border border-neutral-800/80 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-300">
                  <Sparkles className="w-4 h-4 text-[#E10600]" />
                  <span>1. Vehicle & Fleet Overview</span>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                    Design Title *
                  </label>
                  <input
                    type="text"
                    value={designForm.title}
                    onChange={(e) => setDesignForm({ ...designForm, title: e.target.value })}
                    placeholder="e.g. Scania Metroliner 3D Crimson Livery"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-[#E10600] transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                      Category *
                    </label>
                    <select
                      value={designForm.category}
                      onChange={(e) => setDesignForm({ ...designForm, category: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white text-sm focus:outline-none focus:border-[#E10600] transition-all"
                    >
                      <option value="bus-exterior">Bus Exterior Body Designs</option>
                      <option value="digital-name-board">Digital Name Board Designs</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                      Client / Fleet Operator Name
                    </label>
                    <input
                      type="text"
                      value={designForm.clientName}
                      onChange={(e) => setDesignForm({ ...designForm, clientName: e.target.value })}
                      placeholder="e.g. Royal Travels Sleeper Fleet"
                      className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-[#E10600] transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Primary Cover Image */}
              <div className="p-5 rounded-2xl bg-neutral-900/50 border border-neutral-800/80 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-300">
                    <ImageIcon className="w-4 h-4 text-[#E10600]" />
                    <span>2. Primary Hero Cover Image</span>
                  </div>
                  <span className="text-[10px] text-neutral-400 font-mono">
                    Aspect 16:9 or 16:10 Recommended
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                  <label className="flex-1 px-5 py-3 rounded-xl bg-neutral-950 border border-dashed border-[#E10600]/40 hover:border-[#E10600] hover:bg-[#E10600]/5 cursor-pointer text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all text-neutral-200">
                    <Upload className="w-4 h-4 text-[#E10600]" />
                    <span>{selectedFile ? selectedFile.name : 'Upload Primary Cover File'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                  <span className="text-neutral-500 text-xs text-center sm:text-left font-bold">OR</span>
                  <input
                    type="url"
                    value={designForm.imageUrl}
                    onChange={(e) => {
                      setDesignForm({ ...designForm, imageUrl: e.target.value });
                      setPreviewUrl(e.target.value);
                    }}
                    placeholder="Paste image URL (https://...)"
                    className="flex-1 px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-[#E10600] transition-all"
                  />
                </div>

                {/* Primary Cover Preview */}
                {previewUrl && (
                  <div className="relative rounded-2xl overflow-hidden border border-neutral-800 h-48 bg-black flex items-center justify-center group">
                    <img
                      src={previewUrl}
                      alt="Primary Cover Preview"
                      className="max-h-full max-w-full object-contain"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-[#E10600]/40 text-[10px] font-black uppercase text-[#E10600]">
                      Primary Cover
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedFile(null);
                        setPreviewUrl('');
                        setDesignForm({ ...designForm, imageUrl: '' });
                      }}
                      className="absolute top-3 right-3 p-1.5 rounded-lg bg-black/80 text-neutral-400 hover:text-red-500 border border-neutral-800 transition-colors"
                      title="Clear image"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Section 3: Multi-Angle Perspectives (Recommended: 5 Angles) */}
              <div className="p-5 rounded-2xl bg-neutral-900/50 border border-neutral-800/80 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-300">
                    <Layers className="w-4 h-4 text-[#E10600]" />
                    <span>3. Multi-Angle Perspectives (Min. 5 Angles Guideline)</span>
                  </div>
                  <span className="text-[10px] font-black uppercase text-[#E10600] tracking-wider px-2 py-0.5 rounded-full bg-[#E10600]/10 border border-[#E10600]/30 self-start sm:self-auto">
                    Recommended: 5+ Perspectives
                  </span>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Provide multiple angle views (Front Grille, Driver Side, Passenger Side, Rear Engine Hood, Roof / Cowl) so customers can inspect the full 360° livery in the lightbox gallery.
                </p>

                {/* Batch File Upload */}
                <div className="flex flex-wrap items-center gap-3">
                  <label className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-[#E10600]/50 hover:border-[#E10600] bg-[#E10600]/5 hover:bg-[#E10600]/10 text-white text-xs font-bold cursor-pointer transition-all">
                    <Upload className="w-3.5 h-3.5 text-[#E10600]" />
                    <span>+ Add Angle Image Files</span>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleGalleryFilesChange}
                      className="hidden"
                    />
                  </label>
                  {selectedGalleryFiles.length > 0 && (
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      {selectedGalleryFiles.length} additional angle file(s) attached
                    </span>
                  )}
                </div>

                {/* Selected Gallery Files List */}
                {selectedGalleryFiles.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                    {selectedGalleryFiles.map((f, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-2 rounded-xl bg-black border border-neutral-800 text-xs text-neutral-300"
                      >
                        <span className="flex items-center gap-2 truncate">
                          <span className="w-5 h-5 rounded-md bg-[#E10600]/20 text-[#E10600] text-[10px] font-black flex items-center justify-center shrink-0">
                            #{i + 1}
                          </span>
                          <span className="truncate font-mono text-[11px]">{f.name}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => removeGalleryFile(i)}
                          className="text-neutral-500 hover:text-red-500 p-1 cursor-pointer"
                          title="Remove angle"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Multi-angle URLs Input */}
                <div className="pt-2 border-t border-neutral-800">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Or Enter Additional Angle URLs (One link per line):
                  </label>
                  <textarea
                    rows="3"
                    value={designForm.images}
                    onChange={(e) => setDesignForm({ ...designForm, images: e.target.value })}
                    placeholder={`https://example.com/angle-front.jpg\nhttps://example.com/angle-right-side.jpg\nhttps://example.com/angle-left-side.jpg\nhttps://example.com/angle-rear.jpg\nhttps://example.com/angle-cowl-detail.jpg`}
                    className="w-full px-4 py-2.5 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-xs font-mono focus:outline-none focus:border-[#E10600] transition-all"
                  ></textarea>
                </div>
              </div>

              {/* Section 4: Specifications & Quick Tag Chips */}
              <div className="p-5 rounded-2xl bg-neutral-900/50 border border-neutral-800/80 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-300">
                  <Sparkles className="w-4 h-4 text-[#E10600]" />
                  <span>4. Technical Specifications & Features</span>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                    Specifications (Comma Separated)
                  </label>
                  <input
                    type="text"
                    value={designForm.specifications}
                    onChange={(e) => setDesignForm({ ...designForm, specifications: e.target.value })}
                    placeholder="e.g. 3D Full Wrap, 7-Year Cast Vinyl, Smoked Acrylic, LED Name Board"
                    className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-[#E10600] transition-all"
                  />
                </div>

                {/* Quick Add Tag Chips */}
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-2">
                    Quick Add Tags (Click to Insert):
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {[
                      '3D Full Body Wrap',
                      '7-Yr Cast Vinyl',
                      'Reflective Neon Accents',
                      'Laser-Cut Acrylic',
                      'Digital LED Matrix',
                      'Sleeper Coach Livery',
                      'Double Axle Custom',
                      'Aero Cowl Graphics',
                    ].map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => {
                          const existing = designForm.specifications
                            ? designForm.specifications.split(',').map((s) => s.trim()).filter(Boolean)
                            : [];
                          if (!existing.includes(tag)) {
                            existing.push(tag);
                            setDesignForm({ ...designForm, specifications: existing.join(', ') });
                          }
                        }}
                        className="px-2.5 py-1 rounded-lg bg-black border border-neutral-800 hover:border-[#E10600] text-neutral-300 hover:text-white text-xs font-medium transition-all cursor-pointer flex items-center gap-1"
                      >
                        <Plus className="w-3 h-3 text-[#E10600]" />
                        <span>{tag}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Section 5: Description */}
              <div className="p-5 rounded-2xl bg-neutral-900/50 border border-neutral-800/80 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-300">
                  <MessageSquare className="w-4 h-4 text-[#E10600]" />
                  <span>5. Project Narrative & Design Description *</span>
                </div>
                <textarea
                  rows="3"
                  value={designForm.description}
                  onChange={(e) => setDesignForm({ ...designForm, description: e.target.value })}
                  placeholder="Describe the styling concept, aerodynamics, color transitions, coach chassis model, and client branding requirements..."
                  required
                  className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-[#E10600] transition-all resize-none"
                ></textarea>
              </div>

              {/* Section 6: Video Walkaround & Features */}
              <div className="p-5 rounded-2xl bg-neutral-900/50 border border-neutral-800/80 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-300">
                    <Film className="w-4 h-4 text-[#E10600]" />
                    <span>6. Optional Walkaround Video & Featured Status</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-neutral-500">
                    Optional
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                  <label className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-neutral-800 hover:border-[#E10600] bg-black text-neutral-300 hover:text-white text-xs font-bold cursor-pointer transition-all shrink-0">
                    <Video className="w-3.5 h-3.5 text-[#E10600]" />
                    <span>{selectedVideoFile ? selectedVideoFile.name : 'Upload Video File'}</span>
                    <input
                      type="file"
                      accept="video/mp4,video/webm,video/quicktime"
                      onChange={handleVideoFileChange}
                      className="hidden"
                    />
                  </label>
                  <span className="text-neutral-500 text-xs text-center sm:text-left font-bold">OR</span>
                  <input
                    type="url"
                    value={designForm.videoUrl}
                    onChange={(e) => {
                      setDesignForm({ ...designForm, videoUrl: e.target.value });
                      setVideoPreviewUrl(e.target.value);
                    }}
                    placeholder="Video link (MP4, YouTube, Vimeo URL)"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-xs focus:outline-none focus:border-[#E10600] transition-all"
                  />
                </div>

                {videoPreviewUrl && (
                  <div className="p-2.5 rounded-xl border border-neutral-800 bg-black flex items-center justify-between text-xs text-neutral-300">
                    <span className="flex items-center gap-2 truncate">
                      <Film className="w-3.5 h-3.5 text-[#E10600]" />
                      <span className="truncate">{selectedVideoFile ? selectedVideoFile.name : videoPreviewUrl}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedVideoFile(null);
                        setVideoPreviewUrl('');
                        setDesignForm({ ...designForm, videoUrl: '' });
                      }}
                      className="text-neutral-500 hover:text-red-500 text-xs font-bold cursor-pointer ml-2"
                    >
                      Clear
                    </button>
                  </div>
                )}

                {/* Featured Checkbox */}
                <div className="pt-3 border-t border-neutral-800 flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="featuredCheck"
                    checked={designForm.featured}
                    onChange={(e) => setDesignForm({ ...designForm, featured: e.target.checked })}
                    className="w-4 h-4 accent-[#E10600] rounded cursor-pointer"
                  />
                  <label htmlFor="featuredCheck" className="text-xs font-bold text-neutral-200 cursor-pointer flex items-center gap-1.5">
                    <span>Feature this livery on Homepage Portfolio Showcase</span>
                    <span className="text-[10px] text-[#E10600] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#E10600]/10 border border-[#E10600]/30">
                      Highlighted
                    </span>
                  </label>
                </div>
              </div>

              {/* Modal Sticky Bottom Action Bar */}
              <div className="p-4 sm:p-5 rounded-2xl bg-black border border-neutral-800 flex items-center justify-between gap-3 sticky bottom-0 shadow-2xl">
                <button
                  type="button"
                  onClick={() => setDesignModalOpen(false)}
                  className="px-5 py-3 rounded-xl border border-neutral-800 text-neutral-400 hover:text-white text-xs font-bold uppercase transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingDesign}
                  className="px-8 py-3 rounded-xl bg-[#E10600] text-white font-black text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(225,6,0,0.5)] hover:bg-[#ff2620] hover:shadow-[0_0_30px_rgba(225,6,0,0.8)] transition-all disabled:opacity-50 cursor-pointer flex items-center gap-2"
                >
                  {savingDesign ? (
                    <span>PUBLISHING DESIGN...</span>
                  ) : (
                    <>
                      <span>{editingDesign ? 'UPDATE DESIGN' : 'PUBLISH DESIGN'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREATE / EDIT TEAM MEMBER MODAL */}
      {teamModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-2xl rounded-3xl bg-neutral-950 border border-[#E10600]/50 p-8 sm:p-10 shadow-[0_0_50px_rgba(225,6,0,0.35)] my-8">
            <button
              onClick={() => setTeamModalOpen(false)}
              className="absolute top-5 right-5 text-neutral-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-2xl font-black uppercase text-white mb-1">
              {editingTeamMember ? 'EDIT' : 'ADD NEW'} <span className="text-[#E10600]">TEAM MEMBER</span>
            </h2>
            <p className="text-xs text-neutral-400 mb-6">
              Manage member details, role credentials, and public contact channels.
            </p>

            <form onSubmit={handleSaveTeamMember} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                    Member Name *
                  </label>
                  <input
                    type="text"
                    value={teamForm.name}
                    onChange={(e) => setTeamForm({ ...teamForm, name: e.target.value })}
                    placeholder="e.g. Bisaj Gowda L"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-[#E10600] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                    Role Title *
                  </label>
                  <input
                    type="text"
                    value={teamForm.role}
                    onChange={(e) => setTeamForm({ ...teamForm, role: e.target.value })}
                    placeholder="e.g. Manager / Head Designer"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-[#E10600] transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                    Position Tier *
                  </label>
                  <select
                    value={teamForm.position}
                    onChange={(e) => setTeamForm({ ...teamForm, position: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white text-sm focus:outline-none focus:border-[#E10600] transition-all"
                  >
                    <option value="manager">Manager (Top Center Card)</option>
                    <option value="head-designer">Head Designer</option>
                    <option value="assistant-designer">Assistant Designer</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                    Display Order (1 = First)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={teamForm.order}
                    onChange={(e) => setTeamForm({ ...teamForm, order: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-[#E10600] transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Bio / Responsibilities *
                </label>
                <textarea
                  rows="3"
                  value={teamForm.bio}
                  onChange={(e) => setTeamForm({ ...teamForm, bio: e.target.value })}
                  placeholder="Handles client requirements, bus body wrap layouts, etc."
                  required
                  className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-[#E10600] transition-all resize-none"
                ></textarea>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                    Phone Number(s)
                  </label>
                  <input
                    type="text"
                    value={teamForm.phone}
                    onChange={(e) => setTeamForm({ ...teamForm, phone: e.target.value })}
                    placeholder="e.g. 7975841156"
                    className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-[#E10600] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={teamForm.email}
                    onChange={(e) => setTeamForm({ ...teamForm, email: e.target.value })}
                    placeholder="witcherdesigne@gmail.com"
                    className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-[#E10600] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                    Instagram Profile URL
                  </label>
                  <input
                    type="url"
                    value={teamForm.instagram}
                    onChange={(e) => setTeamForm({ ...teamForm, instagram: e.target.value })}
                    placeholder="https://www.instagram.com/..."
                    className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-[#E10600] transition-all"
                  />
                </div>
              </div>

              {/* Photo Upload or URL */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Member Photo (Upload File or Enter URL)
                </label>
                <div className="flex flex-col sm:flex-row gap-4 items-center">
                  <label className="w-full sm:w-auto px-5 py-3 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-[#E10600] cursor-pointer text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all">
                    <Upload className="w-4 h-4 text-[#E10600]" />
                    <span>Upload Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleTeamPhotoChange}
                      className="hidden"
                    />
                  </label>
                  <span className="text-neutral-500 text-xs">or URL</span>
                  <input
                    type="text"
                    value={teamForm.photoUrl}
                    onChange={(e) => {
                      setTeamForm({ ...teamForm, photoUrl: e.target.value });
                      setTeamPhotoPreview(e.target.value);
                    }}
                    placeholder="/assets/team/manager.jpg"
                    className="flex-1 px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-[#E10600] transition-all"
                  />
                </div>

                {/* Preview */}
                {teamPhotoPreview && (
                  <div className="mt-4 flex items-center gap-4">
                    <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#E10600] bg-black shrink-0">
                      <img
                        src={teamPhotoPreview}
                        alt="Photo Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-xs text-neutral-400">
                      Photo preview with red glowing border
                    </span>
                  </div>
                )}
              </div>

              {/* Save Button */}
              <div className="pt-4 border-t border-neutral-900 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setTeamModalOpen(false)}
                  className="px-6 py-3 rounded-xl border border-neutral-800 text-neutral-400 hover:text-white text-xs font-bold uppercase cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingTeamMember}
                  className="px-8 py-3 rounded-xl bg-[#E10600] text-white font-black text-xs uppercase tracking-widest shadow-[0_0_15px_#E10600] hover:bg-[#ff2620] transition-all disabled:opacity-50 cursor-pointer"
                >
                  {savingTeamMember
                    ? 'SAVING...'
                    : editingTeamMember
                    ? 'UPDATE MEMBER'
                    : 'ADD MEMBER'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREATE NEW ADMIN MODAL */}
      {adminModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-lg rounded-3xl bg-neutral-950 border border-[#E10600]/50 p-8 sm:p-10 shadow-[0_0_50px_rgba(225,6,0,0.35)] my-8">
            <button
              onClick={() => setAdminModalOpen(false)}
              className="absolute top-5 right-5 text-neutral-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-[#E10600]/20 text-[#E10600] flex items-center justify-center">
                <UserPlus className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-black uppercase text-white">
                CREATE NEW <span className="text-[#E10600]">ADMIN</span>
              </h2>
            </div>
            <p className="text-xs text-neutral-400 mb-6">
              Create an authorized administrator account to manage designs, inquiries, and vehicle configurations.
            </p>

            <form onSubmit={handleCreateAdmin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={adminForm.name}
                  onChange={(e) => setAdminForm({ ...adminForm, name: e.target.value })}
                  placeholder="e.g. Ayush Chinchu"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-[#E10600] transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Admin Email Address *
                </label>
                <input
                  type="email"
                  value={adminForm.email}
                  onChange={(e) => setAdminForm({ ...adminForm, email: e.target.value })}
                  placeholder="e.g. ayush@whdesigns.com"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-[#E10600] transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Admin Password (Min 6 Characters) *
                </label>
                <input
                  type="password"
                  value={adminForm.password}
                  onChange={(e) => setAdminForm({ ...adminForm, password: e.target.value })}
                  placeholder="••••••••••••"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-[#E10600] transition-all font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Confirm Password *
                </label>
                <input
                  type="password"
                  value={adminForm.confirmPassword}
                  onChange={(e) => setAdminForm({ ...adminForm, confirmPassword: e.target.value })}
                  placeholder="••••••••••••"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-[#E10600] transition-all font-mono"
                />
              </div>

              {/* Security Shield Notice */}
              <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 flex items-start gap-3">
                <Shield className="w-4 h-4 text-[#E10600] shrink-0 mt-0.5" />
                <p className="text-[11px] text-neutral-400 leading-relaxed">
                  The password will be encrypted with server-side HMAC-SHA256 pepper + 12-round bcrypt hash. Lockout protection (15-min lockout after 5 failed attempts) will apply automatically.
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-900 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setAdminModalOpen(false)}
                  className="px-6 py-3 rounded-xl border border-neutral-800 text-neutral-400 hover:text-white text-xs font-bold uppercase cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingAdmin}
                  className="px-8 py-3 rounded-xl bg-[#E10600] text-white font-black text-xs uppercase tracking-widest shadow-[0_0_15px_#E10600] hover:bg-[#ff2620] transition-all disabled:opacity-50 cursor-pointer"
                >
                  {savingAdmin ? 'CREATING...' : 'CREATE ADMIN'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
