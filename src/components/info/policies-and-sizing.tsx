"use client";

import React from "react";
import { Ruler, Truck, RefreshCw, Scissors } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/data/siteConfig";

const STREETWEAR_SIZES = [
  { size: "S", chest: '38" – 40"', length: '27.5"', waist: '28" – 30"' },
  { size: "M", chest: '41" – 43"', length: '28.5"', waist: '31" – 33"' },
  { size: "L", chest: '44" – 46"', length: '29.5"', waist: '34" – 36"' },
  { size: "XL", chest: '47" – 49"', length: '30.5"', waist: '37" – 39"' },
  { size: "XXL", chest: '50" – 52"', length: '31.5"', waist: '40" – 42"' },
];

const NATIVE_SIZES = [
  { size: "S", chest: '38"', shoulder: '17.5"', topLength: '32"', trouserWaist: '30"' },
  { size: "M", chest: '41"', shoulder: '18.5"', topLength: '33.5"', trouserWaist: '32"' },
  { size: "L", chest: '44"', shoulder: '19.5"', topLength: '35"', trouserWaist: '34"' },
  { size: "XL", chest: '47"', shoulder: '20.5"', topLength: '36.5"', trouserWaist: '36"' },
  { size: "XXL", chest: '50"', shoulder: '21.5"', topLength: '38"', trouserWaist: '38" – 40"' },
  {
    size: "Custom",
    chest: "Bespoke",
    shoulder: "Bespoke",
    topLength: "Tailored",
    trouserWaist: "Tailored",
  },
];

export function PoliciesAndSizing() {
  return (
    <div className="space-y-10">
      {/* Size Guide */}
      <section id="size-guide" className="scroll-mt-24">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#FF4D00]/40 bg-[#FF4D00]/10 text-[#FF4D00]">
            <Ruler className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-2xl uppercase tracking-wide text-[#F5F1E8] sm:text-3xl">
              Size Guide
            </h2>
            <p className="text-sm text-[#A8A297]">
              Measurements in inches. Oversized streetwear fits relaxed; native
              wears also support bespoke sizing.
            </p>
          </div>
        </div>

        <Tabs defaultValue="streetwear" className="w-full">
          <TabsList>
            <TabsTrigger value="streetwear">Streetwear (Tees, Hoodies & Joggers)</TabsTrigger>
            <TabsTrigger value="native">Native Wears (Senator, Kaftan & Agbada)</TabsTrigger>
          </TabsList>

          <TabsContent value="streetwear">
            <Card>
              <CardContent className="overflow-x-auto p-0">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#242424] bg-[#161616] text-xs uppercase tracking-wider text-[#FF4D00]">
                    <tr>
                      <th className="px-4 py-3.5">Size</th>
                      <th className="px-4 py-3.5">Chest</th>
                      <th className="px-4 py-3.5">Top Length</th>
                      <th className="px-4 py-3.5">Joggers Waist</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1F1F1F]">
                    {STREETWEAR_SIZES.map((row) => (
                      <tr key={row.size} className="hover:bg-[#171717]">
                        <td className="px-4 py-3 font-semibold text-[#F5F1E8]">
                          {row.size}
                        </td>
                        <td className="px-4 py-3 text-[#CFC9BE]">{row.chest}</td>
                        <td className="px-4 py-3 text-[#CFC9BE]">{row.length}</td>
                        <td className="px-4 py-3 text-[#CFC9BE]">{row.waist}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="native">
            <Card>
              <CardContent className="overflow-x-auto p-0">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#242424] bg-[#161616] text-xs uppercase tracking-wider text-[#FF4D00]">
                    <tr>
                      <th className="px-4 py-3.5">Size</th>
                      <th className="px-4 py-3.5">Chest</th>
                      <th className="px-4 py-3.5">Shoulder</th>
                      <th className="px-4 py-3.5">Tunic Length</th>
                      <th className="px-4 py-3.5">Sokoto / Trouser Waist</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1F1F1F]">
                    {NATIVE_SIZES.map((row) => (
                      <tr key={row.size} className="hover:bg-[#171717]">
                        <td className="px-4 py-3 font-semibold text-[#F5F1E8]">
                          {row.size}
                        </td>
                        <td className="px-4 py-3 text-[#CFC9BE]">{row.chest}</td>
                        <td className="px-4 py-3 text-[#CFC9BE]">{row.shoulder}</td>
                        <td className="px-4 py-3 text-[#CFC9BE]">{row.topLength}</td>
                        <td className="px-4 py-3 text-[#CFC9BE]">{row.trouserWaist}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="flex items-center gap-2 border-t border-[#242424] bg-[#FF4D00]/10 px-4 py-3 text-xs font-medium text-[#F5F1E8]">
                  <Scissors className="h-4 w-4 text-[#FF4D00]" />
                  <span>{siteConfig.business.nativeCustomNote}</span>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </section>

      {/* Delivery & Returns Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        <section id="delivery-info" className="scroll-mt-24">
          <Card className="h-full">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#FF4D00]/40 bg-[#FF4D00]/10 text-[#FF4D00]">
                  <Truck className="h-5 w-5" />
                </div>
                <h2 className="font-display text-2xl uppercase tracking-wide text-[#F5F1E8]">
                  Delivery Information
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[#A8A297]">
                <li>
                  <strong className="text-[#F5F1E8]">Lagos & Abuja Express:</strong>{" "}
                  Same-day or next-day rider dispatch for ready-to-wear stock.
                </li>
                <li>
                  <strong className="text-[#F5F1E8]">Nationwide Delivery:</strong>{" "}
                  2–5 business days across all 36 states via trusted express couriers.
                </li>
                <li>
                  <strong className="text-[#F5F1E8]">Custom Native Tailoring:</strong>{" "}
                  Allow 4–7 working days for bespoke measurements before dispatch.
                </li>
                <li>
                  <strong className="text-[#F5F1E8]">24/7 Order Desk:</strong>{" "}
                  {siteConfig.business.hours} on WhatsApp ({siteConfig.whatsapp.displayNumber}).
                </li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section id="return-policy" className="scroll-mt-24">
          <Card className="h-full">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#FF4D00]/40 bg-[#FF4D00]/10 text-[#FF4D00]">
                  <RefreshCw className="h-5 w-5" />
                </div>
                <h2 className="font-display text-2xl uppercase tracking-wide text-[#F5F1E8]">
                  Return & Exchange Policy
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[#A8A297]">
                <li>
                  <strong className="text-[#F5F1E8]">7-Day Size Exchange:</strong>{" "}
                  Unworn, unwashed standard streetwear and ready-to-wear items
                  with original tags can be exchanged within 7 days of delivery.
                </li>
                <li>
                  <strong className="text-[#F5F1E8]">Bespoke Native Wears:</strong>{" "}
                  Custom-tailored Senator, Agbada, and Kaftan orders are made to
                  your exact specs and qualify for complimentary fit adjustments
                  instead of refunds.
                </li>
                <li>
                  <strong className="text-[#F5F1E8]">Faulty or Wrong Item:</strong>{" "}
                  Report within 48 hours on WhatsApp with photos for immediate
                  pickup and replacement at zero extra cost.
                </li>
              </ul>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
