import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function Menu() {
  const menuCategories = {
    coffee: {
      title: 'coffee',
      items: [
        { 
          name: 'teddy graham latte', 
          price: '$7',
          description: 'double shot expresso, brown sugar, honey, cinnamon, vanilla cold foam' 
        },
        { 
          name: 'banana bread latte', 
          price: '$7',
          description: 'double shot expresso, vanilla bean syrup, banana bread cream top, biscoff crumbs' 
        },
        { 
          name: 'butter beer', 
          price: '$6.25',
          description: 'double shot expresso, butterscotch, salted carmel drizzle, whipped cream' 
        },
        { 
          name: 'saigon fog', 
          price: '$7',
          description: 'vietnamese cold brew, earl grey syrup, vanilla cream top' 
        },
      ]
    },
    matcha: {
      title: 'matcha & tea',
      items: [
        { 
          name: "chapter's matcha", 
          price: '$6.25',
          description: 'matcha, vanilla bean syrup' 
        },
        { 
          name: 'banana bread matcha', 
          price: '$7',
          description: 'matcha, vanilla bean syrup, banana bread cream top, biscoff crumbs' 
        },
        { 
          name: 'fig cardamom matcha', 
          price: '$6.25',
          description: 'matcha, fig cardamom syrup, dried fig' 
        },
        { 
          name: 'black sesame hojicha', 
          price: '$7',
          description: 'hojicha black sesame foam, milk' 
        },
      ]
    }
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="text-center mb-6">
        <h1 className="text-3xl mb-3 font-heading font-bold" style={{ color: 'var(--cafe-green)' }}>our menu</h1>
        <p className="text-base text-muted-foreground max-w-2xl mx-auto">
          from carefully crafted coffee to specialty matcha and seasonal favorites, 
          every drink and bite is made with love and intention.
        </p>
      </div>

      <Tabs defaultValue="coffee" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="coffee">coffee</TabsTrigger>
          <TabsTrigger value="matcha">matcha & tea</TabsTrigger>
        </TabsList>

        {Object.entries(menuCategories).map(([key, category]) => (
          <TabsContent key={key} value={key}>
            <div className="grid md:grid-cols-2 gap-6">
              {category.items.map((item, index) => (
                <Card key={index} className="border-accent/50 h-full">
                  <CardContent className="p-6 flex flex-col justify-center items-center text-center h-full min-h-[160px]">
                    <div className="flex items-center gap-2 mb-3">
                      <h3 className="font-heading font-bold text-sm" style={{ color: 'var(--cafe-green)' }}>
                        {item.name}
                      </h3>
                      <span className="font-heading font-bold text-sm" style={{ color: 'var(--cafe-pink)' }}>
                        {item.price}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-xs leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}