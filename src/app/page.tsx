import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ShieldCheck, Bot, Zap, Smartphone } from 'lucide-react';
import CountdownTimer from '@/components/countdown-timer';
import { LineIcon } from '@/components/icons';

const benefits = [
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: 'ความปลอดภัย',
    description: 'ข้อมูลของคุณจะถูกเก็บเป็นความลับและปลอดภัยสูงสุด',
  },
  {
    icon: <Bot className="h-10 w-10 text-primary" />,
    title: 'ระบบอัตโนมัติ',
    description: 'ฝาก-ถอนเงินรวดเร็วทันใจด้วยระบบอัตโนมัติ 24 ชั่วโมง',
  },
  {
    icon: <Zap className="h-10 w-10 text-primary" />,
    title: 'จ่ายเร็ว',
    description: 'ถูกรางวัลรับเงินทันที ไม่ต้องรอนาน การเงินมั่นคง',
  },
  {
    icon: <Smartphone className="h-10 w-10 text-primary" />,
    title: 'รองรับมือถือ',
    description: 'เล่นได้ทุกที่ ทุกเวลา ผ่านมือถือและทุกอุปกรณ์',
  },
];

const testimonials = [
  {
    name: 'สมชาย',
    avatar: 'https://picsum.photos/100/100?random=1',
    aiHint: 'man portrait',
    review: 'เว็บนี้จ่ายจริงครับ ถูกหวยหลักแสนก็ได้เงินครบถ้วน ไม่เคยมีปัญหาเลย ประทับใจมากครับ',
  },
  {
    name: 'สุปราณี',
    avatar: 'https://picsum.photos/100/100?random=2',
    aiHint: 'woman portrait',
    review: 'ระบบฝากถอนไวมากค่ะ ไม่ถึง 1 นาทีเงินก็เข้าแล้ว เล่นง่ายด้วย แนะนำเลยสำหรับคนชอบความเร็ว',
  },
  {
    name: 'พงษ์ศักดิ์',
    avatar: 'https://picsum.photos/100/100?random=3',
    aiHint: 'person smiling',
    review: 'ชอบที่มีหวยให้เล่นหลายประเภทดีครับ ไม่น่าเบื่อ มีแอดมินคอยตอบคำถามตลอด บริการดีเยี่ยม',
  },
];


export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <main className="flex-grow">
        <section className="relative text-center py-24 md:py-32 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent z-0"></div>
          <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-primary/10 rounded-full filter blur-3xl opacity-50 animate-[spin_20s_linear_infinite]"></div>
          <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-accent/10 rounded-full filter blur-3xl opacity-50 animate-[spin_25s_linear_infinite_reverse]"></div>
          
          <div className="container mx-auto max-w-4xl relative z-10">
            <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-primary to-red-400 animate-pulse">
              หวยออนไลน์
            </h1>
            <p className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mt-2">
              เล่นง่าย จ่ายจริง
            </p>
            <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-foreground/80">
              เชื่อถือได้ 100% กับระบบที่ทันสมัยที่สุด ฝาก-ถอนอัตโนมัติที่รวดเร็วและปลอดภัย พร้อมจ่ายหนักจ่ายจริงทุกรางวัล
            </p>
            <div className="mt-10">
              <Button 
                asChild
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-xl md:text-2xl px-10 py-8 rounded-full transform transition-transform duration-300 hover:scale-105 shadow-[0_0_15px_hsl(var(--accent)),0_0_25px_hsl(var(--accent))] hover:shadow-[0_0_25px_hsl(var(--accent)),0_0_40px_hsl(var(--accent))]"
              >
                <a href="#">สมัครเลย</a>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-16 bg-card/50">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">นับถอยหลังการออกรางวัลครั้งถัดไป</h2>
            <p className="text-foreground/70 mb-8">รางวัลใหญ่อาจเป็นของคุณ</p>
            <CountdownTimer />
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="text-center p-6 bg-card rounded-xl transition-all duration-300 hover:bg-card/70 hover:-translate-y-2">
                  <div className="flex justify-center mb-4">{benefit.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                  <p className="text-foreground/70">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-card/50">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">เสียงตอบรับจากผู้ใช้งาน</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="bg-card border-border/50 transform transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <Avatar className="h-14 w-14">
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.aiHint} width={100} height={100}/>
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-bold text-lg">{testimonial.name}</p>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground/80">“{testimonial.review}”</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-card text-foreground/70 py-10">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-4">ติดต่อเรา</h3>
          <p>หากมีข้อสงสัยหรือต้องการความช่วยเหลือ ติดต่อเราได้ตลอด 24 ชั่วโมง</p>
          <div className="flex justify-center my-6">
             <a href="#" className="flex items-center gap-3 bg-green-500 text-white px-6 py-3 rounded-lg font-bold transition-colors hover:bg-green-600">
              <LineIcon className="h-7 w-7" />
              <span>Line Official</span>
            </a>
          </div>
          <div className="border-t border-border/20 pt-6 mt-6">
            <p className="text-sm">&copy; {new Date().getFullYear()} รวยทันใจ. สงวนลิขสิทธิ์.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
