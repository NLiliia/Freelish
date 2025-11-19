import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import cloud from "@/assets/cloud.png";

const Calculator = () => {
  const [format, setFormat] = useState("online-individual");
  const [lessons, setLessons] = useState([8]);
  const [duration, setDuration] = useState("60");

  const prices: Record<string, Record<string, number>> = {
    "online-individual": { "45": 400, "60": 500, "90": 700 },
    "online-group": { "45": 200, "60": 250, "90": 350 },
    "offline-individual": { "45": 500, "60": 600, "90": 850 },
    "offline-group": { "45": 250, "60": 300, "90": 400 }
  };

  const calculatePrice = () => {
    const basePrice = prices[format][duration];
    const totalLessons = lessons[0];
    let discount = 1;
    
    if (totalLessons >= 20) discount = 0.85;
    else if (totalLessons >= 12) discount = 0.9;
    else if (totalLessons >= 8) discount = 0.95;
    
    return Math.round(basePrice * totalLessons * discount);
  };

  const formatLabels: Record<string, string> = {
    "online-individual": "Онлайн індивідуально",
    "online-group": "Онлайн в групі",
    "offline-individual": "Офлайн індивідуально",
    "offline-group": "Офлайн в групі"
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-32 pb-20 px-4 bg-background relative overflow-hidden">
        <img src={cloud} alt="" className="absolute top-20 left-10 w-40 h-auto opacity-10 animate-float" />
        <img src={cloud} alt="" className="absolute bottom-20 right-10 w-32 h-auto opacity-10 animate-float" style={{animationDelay: '2s'}} />
        
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-black text-primary mb-6">
              Ціни
            </h1>
            <p className="text-xl text-muted-foreground">
              Розрахуйте вартість навчання залежно від ваших потреб
            </p>
          </div>

          <Card className="border-2 border-accent shadow-2xl">
            <CardHeader className="bg-secondary/30">
              <CardTitle className="text-3xl text-primary">Налаштуйте параметри</CardTitle>
              <CardDescription>Виберіть формат, кількість занять та тривалість</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="space-y-3">
                <Label htmlFor="format" className="text-lg font-semibold">Формат навчання</Label>
                <Select value={format} onValueChange={setFormat}>
                  <SelectTrigger id="format" className="h-12 text-base border-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="online-individual">Онлайн індивідуально</SelectItem>
                    <SelectItem value="online-group">Онлайн в групі (3-5 осіб)</SelectItem>
                    <SelectItem value="offline-individual">Офлайн індивідуально</SelectItem>
                    <SelectItem value="offline-group">Офлайн в групі (3-5 осіб)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label htmlFor="duration" className="text-lg font-semibold">Тривалість заняття</Label>
                <Select value={duration} onValueChange={setDuration}>
                  <SelectTrigger id="duration" className="h-12 text-base border-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="45">45 хвилин</SelectItem>
                    <SelectItem value="60">60 хвилин</SelectItem>
                    <SelectItem value="90">90 хвилин</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <Label className="text-lg font-semibold">Кількість занять</Label>
                  <span className="text-2xl font-bold text-accent">{lessons[0]} занять</span>
                </div>
                <Slider
                  value={lessons}
                  onValueChange={setLessons}
                  min={4}
                  max={32}
                  step={4}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>4 заняття</span>
                  <span>32 заняття</span>
                </div>
              </div>

              <div className="pt-6 border-t-2 border-border">
                <div className="bg-primary/10 rounded-xl p-6 text-center">
                  <p className="text-sm text-muted-foreground mb-2">Загальна вартість курсу</p>
                  <p className="text-5xl font-black text-primary mb-4">
                    {calculatePrice().toLocaleString('uk-UA')} ₴
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {formatLabels[format]} • {duration} хв • {lessons[0]} занять
                  </p>
                  {lessons[0] >= 8 && (
                    <p className="text-accent font-semibold mt-3">
                      🎉 Знижка {lessons[0] >= 20 ? '15%' : lessons[0] >= 12 ? '10%' : '5%'} вже застосована!
                    </p>
                  )}
                </div>
              </div>

              <div className="bg-secondary/20 rounded-lg p-4 text-sm text-muted-foreground">
                <p className="font-semibold mb-2">Умови знижок:</p>
                <ul className="space-y-1 list-disc list-inside">
                  <li>8-11 занять: знижка 5%</li>
                  <li>12-19 занять: знижка 10%</li>
                  <li>20+ занять: знижка 15%</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Calculator;