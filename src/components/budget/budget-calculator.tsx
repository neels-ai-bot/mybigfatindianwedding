"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trash2, Plus, DollarSign, PieChart } from "lucide-react";

interface BudgetItem {
  id: string;
  category: string;
  name: string;
  estimated: number;
  actual: number;
  paid: boolean;
}

const DEFAULT_ITEMS: BudgetItem[] = [
  { id: "1", category: "Venue", name: "Venue Rental", estimated: 15000, actual: 0, paid: false },
  { id: "2", category: "Catering", name: "Catering & Food", estimated: 25000, actual: 0, paid: false },
  { id: "3", category: "Photography", name: "Photography & Video", estimated: 8000, actual: 0, paid: false },
  { id: "4", category: "Decoration", name: "Decoration & Mandap", estimated: 10000, actual: 0, paid: false },
  { id: "5", category: "Music", name: "DJ & Music", estimated: 3000, actual: 0, paid: false },
  { id: "6", category: "Makeup", name: "Bridal Makeup & Hair", estimated: 2500, actual: 0, paid: false },
  { id: "7", category: "Mehndi", name: "Mehndi Artist", estimated: 1500, actual: 0, paid: false },
  { id: "8", category: "Clothing", name: "Bridal Wear & Jewelry", estimated: 5000, actual: 0, paid: false },
  { id: "9", category: "Invitations", name: "Invitations & Stationery", estimated: 1500, actual: 0, paid: false },
  { id: "10", category: "Planner", name: "Wedding Planner", estimated: 5000, actual: 0, paid: false },
  { id: "11", category: "Priest", name: "Priest / Pandit", estimated: 1000, actual: 0, paid: false },
  { id: "12", category: "Sweets", name: "Cake & Sweets", estimated: 2000, actual: 0, paid: false },
  { id: "13", category: "Baraat", name: "Baraat (Horse/Dhol)", estimated: 1500, actual: 0, paid: false },
];

const TEMPLATES = [
  { name: "Traditional Hindu (200 guests)", total: 80000 },
  { name: "Sikh Anand Karaj (150 guests)", total: 60000 },
  { name: "Muslim Nikah (200 guests)", total: 70000 },
  { name: "Modern Fusion (100 guests)", total: 50000 },
];

export function BudgetCalculator() {
  const [items, setItems] = useState<BudgetItem[]>(DEFAULT_ITEMS);
  const [totalBudget, setTotalBudget] = useState(80000);

  const totalEstimated = items.reduce((sum, item) => sum + item.estimated, 0);
  const totalActual = items.reduce((sum, item) => sum + item.actual, 0);
  const remaining = totalBudget - totalEstimated;
  const totalPaid = items
    .filter((item) => item.paid)
    .reduce((sum, item) => sum + (item.actual || item.estimated), 0);

  function addItem() {
    const newItem: BudgetItem = {
      id: Date.now().toString(),
      category: "Other",
      name: "New Item",
      estimated: 0,
      actual: 0,
      paid: false,
    };
    setItems([...items, newItem]);
  }

  function removeItem(id: string) {
    setItems(items.filter((item) => item.id !== id));
  }

  function updateItem(id: string, field: keyof BudgetItem, value: string | number | boolean) {
    setItems(
      items.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  }

  function applyTemplate(total: number) {
    const ratio = total / 80000;
    setTotalBudget(total);
    setItems(
      DEFAULT_ITEMS.map((item) => ({
        ...item,
        estimated: Math.round(item.estimated * ratio),
        actual: 0,
        paid: false,
      }))
    );
  }

  function formatDollars(cents: number) {
    return `$${cents.toLocaleString()}`;
  }

  return (
    <div className="space-y-6">
      {/* Templates */}
      <div>
        <h3 className="mb-3 text-sm font-medium">Quick Start Templates</h3>
        <div className="flex flex-wrap gap-2">
          {TEMPLATES.map((t) => (
            <Button
              key={t.name}
              variant="outline"
              size="sm"
              onClick={() => applyTemplate(t.total)}
            >
              {t.name}
            </Button>
          ))}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">Total Budget</p>
            </div>
            <Input
              type="number"
              value={totalBudget}
              onChange={(e) => setTotalBudget(parseInt(e.target.value) || 0)}
              className="mt-1 border-0 p-0 text-2xl font-bold focus-visible:ring-0"
            />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Estimated Total</p>
            <p className="mt-1 text-2xl font-bold">
              {formatDollars(totalEstimated)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Remaining</p>
            <p
              className={`mt-1 text-2xl font-bold ${
                remaining < 0 ? "text-red-500" : "text-green-600"
              }`}
            >
              {formatDollars(remaining)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <PieChart className="h-4 w-4 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">Paid So Far</p>
            </div>
            <p className="mt-1 text-2xl font-bold">
              {formatDollars(totalPaid)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Budget Items Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Budget Breakdown
            <Button size="sm" variant="outline" onClick={addItem}>
              <Plus className="mr-2 h-4 w-4" /> Add Item
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Header */}
          <div className="mb-2 hidden grid-cols-[1fr_2fr_1fr_1fr_auto_auto] gap-3 text-sm font-medium text-muted-foreground sm:grid">
            <span>Category</span>
            <span>Item</span>
            <span>Estimated</span>
            <span>Actual</span>
            <span>Paid</span>
            <span></span>
          </div>

          {/* Rows */}
          <div className="space-y-2">
            {items.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 gap-2 rounded-lg border p-3 sm:grid-cols-[1fr_2fr_1fr_1fr_auto_auto] sm:items-center sm:gap-3 sm:border-0 sm:p-0"
              >
                <Input
                  value={item.category}
                  onChange={(e) =>
                    updateItem(item.id, "category", e.target.value)
                  }
                  className="text-sm"
                  placeholder="Category"
                />
                <Input
                  value={item.name}
                  onChange={(e) => updateItem(item.id, "name", e.target.value)}
                  className="text-sm"
                  placeholder="Item name"
                />
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                    $
                  </span>
                  <Input
                    type="number"
                    value={item.estimated || ""}
                    onChange={(e) =>
                      updateItem(
                        item.id,
                        "estimated",
                        parseInt(e.target.value) || 0
                      )
                    }
                    className="pl-7 text-sm"
                    placeholder="0"
                  />
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                    $
                  </span>
                  <Input
                    type="number"
                    value={item.actual || ""}
                    onChange={(e) =>
                      updateItem(
                        item.id,
                        "actual",
                        parseInt(e.target.value) || 0
                      )
                    }
                    className="pl-7 text-sm"
                    placeholder="0"
                  />
                </div>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={item.paid}
                    onChange={(e) =>
                      updateItem(item.id, "paid", e.target.checked)
                    }
                    className="h-4 w-4 rounded border"
                  />
                  <span className="text-sm sm:hidden">Paid</span>
                </label>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeItem(item.id)}
                  className="text-muted-foreground hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
