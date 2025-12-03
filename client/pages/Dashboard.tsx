import { useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletDisconnectButton } from '@solana/wallet-adapter-react-ui';
import { LogOut, BookOpen, Clock, Trophy, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Course {
  id: string;
  title: string;
  description: string;
  progress: number;
  week: number;
  totalWeeks: number;
  intensity: 'low' | 'medium' | 'high';
  instructor: string;
  students: number;
}

interface Enrollment {
  trackId: string;
  trackTitle: string;
  intensity: 'low' | 'medium' | 'high';
  enrolledDate: string;
  progress: number;
}

export default function Dashboard() {
  const { publicKey, disconnect } = useWallet();
  const navigate = useNavigate();
  const [enrollments, setEnrollments] = useState<Enrollment[]>([
    {
      trackId: 'blockchain-dev',
      trackTitle: 'Blockchain Development',
      intensity: 'medium',
      enrolledDate: '2025-01-15',
      progress: 35,
    },
    {
      trackId: 'defi-advanced',
      trackTitle: 'DeFi Advanced Concepts',
      intensity: 'high',
      enrolledDate: '2025-01-20',
      progress: 15,
    },
  ]);

  const courses: Course[] = [
    {
      id: 'blockchain-dev',
      title: 'Blockchain Development',
      description: 'Learn Solana smart contract development with Rust',
      progress: 35,
      week: 5,
      totalWeeks: 12,
      intensity: 'medium',
      instructor: 'Dr. Sarah Chen',
      students: 245,
    },
    {
      id: 'defi-advanced',
      title: 'DeFi Advanced Concepts',
      description: 'Master advanced DeFi protocols and strategies',
      progress: 15,
      week: 2,
      totalWeeks: 12,
      intensity: 'high',
      instructor: 'Prof. James Williams',
      students: 156,
    },
    {
      id: 'nft-mastery',
      title: 'NFT Mastery',
      description: 'Create, deploy, and market NFTs on Solana',
      progress: 0,
      week: 1,
      totalWeeks: 12,
      intensity: 'low',
      instructor: 'Emma Rodriguez',
      students: 312,
    },
  ];

  const handleDisconnect = async () => {
    await disconnect();
    navigate('/');
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className="min-h-screen w-full bg-background text-foreground pt-24 pb-12">
      <div className="container px-4">
        {/* Header with User Info */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold font-heading text-gradient mb-3">
                Welcome to Your Dashboard
              </h1>
              <div className="flex items-center gap-2 text-foreground/70">
                <span className="text-sm">Connected Wallet:</span>
                <span className="text-sm font-mono bg-primary/10 border border-primary/30 rounded px-3 py-1">
                  {publicKey && formatAddress(publicKey.toString())}
                </span>
              </div>
            </div>
            <button
              onClick={handleDisconnect}
              className="flex items-center gap-2 btn-glow-secondary px-6 py-3 rounded-lg border border-secondary/50 bg-secondary/10 text-secondary font-semibold hover:bg-secondary/20 transition-all w-full md:w-auto justify-center"
            >
              <LogOut className="w-4 h-4" />
              Disconnect Wallet
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="cosmic-card p-6">
              <div className="text-2xl font-bold text-secondary mb-1">
                {enrollments.length}
              </div>
              <p className="text-sm text-foreground/60">Active Courses</p>
            </div>
            <div className="cosmic-card p-6">
              <div className="text-2xl font-bold text-accent mb-1">
                {Math.round(enrollments.reduce((a, b) => a + b.progress, 0) / enrollments.length)}%
              </div>
              <p className="text-sm text-foreground/60">Average Progress</p>
            </div>
            <div className="cosmic-card p-6">
              <div className="text-2xl font-bold text-primary mb-1">12</div>
              <p className="text-sm text-foreground/60">Weeks Per Course</p>
            </div>
            <div className="cosmic-card p-6">
              <div className="text-2xl font-bold text-secondary mb-1">0</div>
              <p className="text-sm text-foreground/60">Certificates Earned</p>
            </div>
          </div>
        </div>

        {/* Active Courses Section */}
        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-gradient mb-6">
            Your Active Courses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses
              .filter((course) =>
                enrollments.some((e) => e.trackId === course.id)
              )
              .map((course) => {
                const enrollment = enrollments.find(
                  (e) => e.trackId === course.id
                );
                return (
                  <div
                    key={course.id}
                    className="cosmic-card hover:border-secondary/60 transition-all flex flex-col h-full"
                  >
                    {/* Header */}
                    <div className="mb-4">
                      <h3 className="text-lg font-bold text-foreground mb-1">
                        {course.title}
                      </h3>
                      <p className="text-sm text-foreground/70 line-clamp-2">
                        {course.description}
                      </p>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-foreground/60 font-medium">
                          Week {course.week} of {course.totalWeeks}
                        </span>
                        <span className="text-xs font-bold text-secondary">
                          {course.progress}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-primary/20 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </div>

                    {/* Course Info */}
                    <div className="space-y-3 mb-4 text-sm text-foreground/70 flex-1">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-secondary" />
                        <span>{course.instructor}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-secondary" />
                        <span>{course.students} students enrolled</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-secondary" />
                        <span className="capitalize">
                          {enrollment?.intensity} intensity
                        </span>
                      </div>
                    </div>

                    {/* Action Button */}
                    <button className="btn-glow w-full px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all text-sm">
                      Continue Learning
                    </button>
                  </div>
                );
              })}
          </div>
        </div>

        {/* Available Courses Section */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-gradient mb-6">
            Available Courses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses
              .filter(
                (course) =>
                  !enrollments.some((e) => e.trackId === course.id)
              )
              .map((course) => (
                <div
                  key={course.id}
                  className="cosmic-card hover:border-secondary/60 transition-all flex flex-col h-full"
                >
                  {/* Header */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-bold text-foreground">
                        {course.title}
                      </h3>
                      <Trophy className="w-5 h-5 text-accent" />
                    </div>
                    <p className="text-sm text-foreground/70 line-clamp-2">
                      {course.description}
                    </p>
                  </div>

                  {/* Course Info */}
                  <div className="space-y-3 mb-4 text-sm text-foreground/70 flex-1">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-secondary" />
                      <span>{course.instructor}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-secondary" />
                      <span>{course.students} students</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-secondary" />
                      <span className="capitalize">
                        {course.intensity} intensity • {course.totalWeeks} weeks
                      </span>
                    </div>
                  </div>

                  {/* Enroll Button */}
                  <button className="btn-glow-secondary w-full px-4 py-2 rounded-lg border border-secondary/50 bg-secondary/5 text-secondary font-semibold hover:bg-secondary/10 transition-all text-sm">
                    Enroll Now
                  </button>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
