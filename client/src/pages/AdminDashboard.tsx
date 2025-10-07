import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Shield, ClipboardList, Megaphone, LogOut, Calendar, User, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("bookings");

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/auth/check", {
          credentials: "include",
        });
        const data = await res.json();
        if (!data.authenticated) {
          setLocation("/admin");
        }
      } catch (error) {
        setLocation("/admin");
      }
    };
    checkAuth();
  }, [setLocation]);

  const { data: bookings = [], isLoading: bookingsLoading } = useQuery<any[]>({
    queryKey: ["/api/bookings"],
  });

  const { data: advertisers = [], isLoading: advertisersLoading } = useQuery<any[]>({
    queryKey: ["/api/advertisers"],
  });

  const handleLogout = async () => {
    try {
      await apiRequest("POST", "/api/logout", {});
      setLocation("/admin");
    } catch (error) {
      console.error("Logout failed:", error);
      setLocation("/admin");
    }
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
              <div className="text-2xl font-bold" data-testid="text-booking-count">
                {bookingsLoading ? "..." : bookings.length}
              </div>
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
              <div className="text-2xl font-bold" data-testid="text-ad-count">
                {advertisersLoading ? "..." : advertisers.length}
              </div>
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
                {bookingsLoading ? (
                  <div className="text-center py-8 text-muted-foreground">로딩 중...</div>
                ) : bookings.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    아직 예약 신청이 없습니다
                  </div>
                ) : (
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
                        {bookings.map((booking: any) => (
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
                )}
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
                {advertisersLoading ? (
                  <div className="text-center py-8 text-muted-foreground">로딩 중...</div>
                ) : advertisers.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    아직 광고 신청이 없습니다
                  </div>
                ) : (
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
                        {advertisers.map((advertiser: any) => (
                          <TableRow key={advertiser.id} data-testid={`row-advertiser-${advertiser.id}`}>
                            <TableCell className="font-medium">{advertiser.companyName}</TableCell>
                            <TableCell>{advertiser.representative}</TableCell>
                            <TableCell>{advertiser.phone}</TableCell>
                            <TableCell className="text-muted-foreground">{advertiser.email}</TableCell>
                            <TableCell>
                              <Badge variant="secondary">
                                {new Date(advertiser.createdAt).toLocaleDateString('ko-KR')}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
