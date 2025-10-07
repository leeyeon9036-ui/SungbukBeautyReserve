import { useState } from "react";
import { useLocation } from "wouter";
import { Shield, ClipboardList, Megaphone, LogOut, Calendar, User, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

//todo: remove mock functionality
const mockBookings = [
  {
    id: 1,
    date: "2024-03-15",
    time: "14:00",
    name: "김철수",
    phone: "010-1234-5678",
    school: "고려대학교",
    studentId: "2024123456",
    email: "student@korea.ac.kr",
    location: "안암동",
    priceRange: "2~3만원",
    stylistGender: "무관",
    stylistAge: "20대",
    desiredStyle: "투블럭 컷",
    additionalRequests: "옆머리 짧게 부탁드립니다",
  },
  {
    id: 2,
    date: "2024-03-16",
    time: "10:30",
    name: "이영희",
    phone: "010-9876-5432",
    school: "성신여자대학교",
    studentId: "2023456789",
    email: "student@sungshin.ac.kr",
    location: "돈암동",
    priceRange: "3~5만원",
    stylistGender: "여성",
    stylistAge: "30대",
    desiredStyle: "레이어드 컷, 자연스러운 웨이브",
    additionalRequests: "",
  },
];

const mockAdvertisers = [
  {
    id: 1,
    companyName: "(주)뷰티플러스",
    representative: "박민수",
    phone: "02-123-4567",
    email: "contact@beautyplus.kr",
    submittedAt: "2024-03-10",
  },
  {
    id: 2,
    companyName: "스타일랩 코리아",
    representative: "최지은",
    phone: "02-987-6543",
    email: "info@stylelab.co.kr",
    submittedAt: "2024-03-12",
  },
];

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("bookings");

  const handleLogout = () => {
    console.log("Logging out");
    setLocation("/admin");
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl flex h-16 md:h-20 items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-primary" />
            <div>
              <span className="font-bold text-lg">관리자 대시보드</span>
              <p className="text-xs text-muted-foreground hidden md:block">성북구 미용실 예약 관리</p>
            </div>
          </div>
          
          <Button 
            variant="outline" 
            onClick={handleLogout}
            data-testid="button-logout"
          >
            <LogOut className="w-4 h-4 mr-2" />
            로그아웃
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">환영합니다, 관리자님</h1>
          <p className="text-muted-foreground">
            제출된 예약 신청과 광고 신청을 확인하고 관리하세요
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">총 예약 신청</CardTitle>
              <ClipboardList className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-booking-count">{mockBookings.length}</div>
              <p className="text-xs text-muted-foreground">
                대기 중인 예약 건
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">총 광고 신청</CardTitle>
              <Megaphone className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-ad-count">{mockAdvertisers.length}</div>
              <p className="text-xs text-muted-foreground">
                접수된 광고 신청 건
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList>
            <TabsTrigger value="bookings" data-testid="tab-bookings">
              <ClipboardList className="w-4 h-4 mr-2" />
              예약 신청
            </TabsTrigger>
            <TabsTrigger value="advertisers" data-testid="tab-advertisers">
              <Megaphone className="w-4 h-4 mr-2" />
              광고 신청
            </TabsTrigger>
          </TabsList>

          <TabsContent value="bookings" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>예약 신청 목록</CardTitle>
                <CardDescription>
                  사용자가 제출한 미용실 예약 신청 내역입니다
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>예약 정보</TableHead>
                        <TableHead>신청자</TableHead>
                        <TableHead>연락처</TableHead>
                        <TableHead>요구사항</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockBookings.map((booking) => (
                        <TableRow key={booking.id} data-testid={`row-booking-${booking.id}`}>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-muted-foreground" />
                                <span className="font-medium">{booking.date}</span>
                                <Badge variant="secondary">{booking.time}</Badge>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <User className="w-4 h-4 text-muted-foreground" />
                                <span className="font-medium">{booking.name}</span>
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {booking.school} ({booking.studentId})
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="flex items-center gap-2 text-sm">
                                <Phone className="w-3 h-3 text-muted-foreground" />
                                <span>{booking.phone}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <Mail className="w-3 h-3 text-muted-foreground" />
                                <span className="text-muted-foreground">{booking.email}</span>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1 max-w-xs">
                              <div className="flex items-center gap-2 text-sm">
                                <MapPin className="w-3 h-3 text-muted-foreground" />
                                <span>{booking.location}</span>
                                <Badge variant="outline" className="text-xs">{booking.priceRange}</Badge>
                              </div>
                              <p className="text-sm text-muted-foreground line-clamp-2">
                                {booking.desiredStyle}
                              </p>
                              <div className="flex gap-1 flex-wrap">
                                <Badge variant="secondary" className="text-xs">
                                  {booking.stylistGender}
                                </Badge>
                                <Badge variant="secondary" className="text-xs">
                                  {booking.stylistAge}
                                </Badge>
                              </div>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="advertisers" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>광고 신청 목록</CardTitle>
                <CardDescription>
                  광고주가 제출한 배너 광고 신청 내역입니다
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>기업명</TableHead>
                        <TableHead>대표자명</TableHead>
                        <TableHead>연락처</TableHead>
                        <TableHead>이메일</TableHead>
                        <TableHead>신청일</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockAdvertisers.map((advertiser) => (
                        <TableRow key={advertiser.id} data-testid={`row-advertiser-${advertiser.id}`}>
                          <TableCell className="font-medium">{advertiser.companyName}</TableCell>
                          <TableCell>{advertiser.representative}</TableCell>
                          <TableCell>{advertiser.phone}</TableCell>
                          <TableCell className="text-muted-foreground">{advertiser.email}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">{advertiser.submittedAt}</Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
