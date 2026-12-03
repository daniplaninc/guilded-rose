export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  LEGENDARY: string = 'Sulfuras, Hand of Ragnaros';
  BACKSTAGE_PASS: string = 'Backstage passes to a TAFKAL80ETC concert';
  AGED_BRIE: string = 'Aged Brie';
  CONJURED: string = 'Conjured Mana Cake';

  updateQuality() {
    for (let i = 0; i < this.items.length; i++) {
      if (this.items[i].name === this.LEGENDARY) {
        continue;
      }

      let quality = this.items[i].quality;
      let sellIn = this.items[i].sellIn;

      switch (this.items[i].name) {
        case this.LEGENDARY:
          break;

        case this.AGED_BRIE:
          sellIn = sellIn - 1;
          quality = quality + 1;
          if (sellIn < 0) {
            quality = quality + 1;
          }
          break;

        case this.BACKSTAGE_PASS:
          sellIn = sellIn - 1;
          quality = quality + 1;
          
          if (sellIn < 10) {
            quality = quality + 1;
          }
          if (sellIn < 5) {
            quality = quality + 1;
          }         
          
          if (sellIn < 0) {
            quality = 0
          }
          break;

        case this.CONJURED:
          sellIn = sellIn - 1;
          quality = quality - 2;
          break;

        default:
          sellIn = sellIn - 1;
          quality = quality - 1;
          if (sellIn < 0) {
            quality = quality - 1;
          }
          break;
      }

      // Quality constraints
      if (quality > 50) {
        quality = 50;
      }
      if (quality < 0) {
        quality = 0;
      }

      this.items[i].sellIn = sellIn;
      this.items[i].quality = quality;
    }

    return this.items;
  }
}
