import asyncio
from decimal import Decimal
from sqlalchemy import delete
from app.core.database import init_db, AsyncSessionLocal
from app.models.models import Category, Product, ProductImage, Review, Favorite, CartItem, OrderItem, UnitEnum, BadgeEnum

CATEGORIES = [
    {"name_tj": "Сабзавот", "name_ru": "Овощи", "slug": "sabzavot", "icon_url": "🥦", "sort_order": 1},
    {"name_tj": "Мева ва буттамева", "name_ru": "Фрукты и ягоды", "slug": "meva", "icon_url": "🍎", "sort_order": 2},
    {"name_tj": "Гиёҳҳо ва кабудӣ", "name_ru": "Зелень и травы", "slug": "kabudi", "icon_url": "🌿", "sort_order": 3},
    {"name_tj": "Маҳсулоти ширӣ", "name_ru": "Молочные продукты", "slug": "shiri", "icon_url": "🥛", "sort_order": 4},
    {"name_tj": "Чакка ва панир", "name_ru": "Сузьма и сыр", "slug": "chakkayu-panir", "icon_url": "🧀", "sort_order": 5},
    {"name_tj": "Донагиҳо ва ғалладона", "name_ru": "Орехи и бобовые", "slug": "donagiho", "icon_url": "🌾", "sort_order": 6},
    {"name_tj": "Ширинӣ ва қаннодӣ", "name_ru": "Сладости и конфеты", "slug": "shiriniho", "icon_url": "🍬", "sort_order": 7},
    {"name_tj": "Нӯшокиҳо", "name_ru": "Напитки", "slug": "nushokiho", "icon_url": "🧃", "sort_order": 8},
    {"name_tj": "Асали табиӣ", "name_ru": "Натуральный мед", "slug": "asal", "icon_url": "🍯", "sort_order": 9},
    {"name_tj": "Маҳсулоти рӯзгор", "name_ru": "Хозяйственные товары", "slug": "ruzgor", "icon_url": "🧴", "sort_order": 10},
]

PRODUCTS = [
    # Сабзавот
    {
        "name_tj": "Пиёз", "name_ru": "Лук", "slug": "piyoz", "category_slug": "sabzavot", 
        "price": Decimal("4.50"), "unit": UnitEnum.kg, "weight": "1 кг",
        "image": "https://images.unsplash.com/photo-1508747703725-719777637510?q=80&w=300&auto=format&fit=crop",
        "description": "Пиёзи тару тозаи ватанӣ."
    },
    {
        "name_tj": "Картошка", "name_ru": "Картофель", "slug": "kartoshka", "category_slug": "sabzavot", 
        "price": Decimal("6.00"), "unit": UnitEnum.kg, "weight": "1 кг",
        "image": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?q=80&w=300&auto=format&fit=crop",
        "description": "Картошкаи олии Ҷиргатол."
    },
    {
        "name_tj": "Помидор", "name_ru": "Помидоры", "slug": "pomidor", "category_slug": "sabzavot", 
        "price": Decimal("12.00"), "unit": UnitEnum.kg, "weight": "1 кг",
        "image": "https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?q=80&w=300&auto=format&fit=crop",
        "description": "Помидорҳои сершираи Ҳисор."
    },
    {
        "name_tj": "Бодиринг", "name_ru": "Огурцы", "slug": "bodiring", "category_slug": "sabzavot", 
        "price": Decimal("8.00"), "unit": UnitEnum.kg, "weight": "1 кг",
        "image": "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?q=80&w=300&auto=format&fit=crop",
        "description": "Бодиринги тару тоза."
    },
    {
        "name_tj": "Сабзӣ", "name_ru": "Морковь", "slug": "sabzi", "category_slug": "sabzavot", 
        "price": Decimal("6.50"), "unit": UnitEnum.kg, "weight": "1 кг",
        "image": "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?q=80&w=300&auto=format&fit=crop",
        "description": "Сабзии зарди ошӣ ва сурх."
    },
    {
        "name_tj": "Гулкарам", "name_ru": "Цветная капуста", "slug": "gulkaram", "category_slug": "sabzavot", 
        "price": Decimal("15.00"), "unit": UnitEnum.kg, "weight": "1 кг",
        "image": "https://images.unsplash.com/photo-1568584711299-de2bd64522b5?q=80&w=300&auto=format&fit=crop",
        "description": "Гулкарами тоза ва босифат."
    },
    # Мева
    {
        "name_tj": "Себи сурх", "name_ru": "Красные яблоки", "slug": "sebi-surkh", "category_slug": "meva", 
        "price": Decimal("18.00"), "old_price": Decimal("21.00"), "discount": 15, "unit": UnitEnum.kg, "weight": "1 кг",
        "image": "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?q=80&w=300&auto=format&fit=crop",
        "description": "Себи сурхи ширин аз боғҳои Тоҷикистон."
    },
    {
        "name_tj": "Банан", "name_ru": "Бананы", "slug": "banan", "category_slug": "meva", 
        "price": Decimal("16.00"), "unit": UnitEnum.kg, "weight": "1 кг",
        "image": "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?q=80&w=300&auto=format&fit=crop",
        "description": "Банани ширин ва серғизо."
    },
    # Донагиҳо
    {
        "name_tj": "Пистаи шӯри Рашт", "name_ru": "Фисташки соленые", "slug": "pistai-shur", "category_slug": "donagiho", 
        "price": Decimal("95.00"), "unit": UnitEnum.g, "weight": "500 гр",
        "image": "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?q=80&w=300&auto=format&fit=crop",
        "description": "Пистаи шӯри хуштамъ."
    },
    {
        "name_tj": "Пистаи хом", "name_ru": "Фисташки сырые", "slug": "pistai-khom", "category_slug": "donagiho", 
        "price": Decimal("110.00"), "unit": UnitEnum.g, "weight": "500 гр",
        "image": "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?q=80&w=300&auto=format&fit=crop",
        "description": "Пистаи хоми табиӣ."
    },
    {
        "name_tj": "Бодом", "name_ru": "Миндаль", "slug": "bodom", "category_slug": "donagiho", 
        "price": Decimal("85.00"), "unit": UnitEnum.g, "weight": "500 гр",
        "image": "https://images.unsplash.com/photo-1508061253366-f7da158b6d96?q=80&w=300&auto=format&fit=crop",
        "description": "Бодоми ширин."
    },
    {
        "name_tj": "Мавизи зард", "name_ru": "Изюм желтый", "slug": "mavizi-zard", "category_slug": "donagiho", 
        "price": Decimal("35.00"), "unit": UnitEnum.g, "weight": "500 гр",
        "image": "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?q=80&w=300&auto=format&fit=crop",
        "description": "Мавизи соягии зард."
    },
    {
        "name_tj": "Мавизи сиёҳ", "name_ru": "Изюм черный", "slug": "mavizi-siyoh", "category_slug": "donagiho", 
        "price": Decimal("40.00"), "unit": UnitEnum.g, "weight": "500 гр",
        "image": "https://images.unsplash.com/photo-1536647240361-395de0e352ef?q=80&w=300&auto=format&fit=crop",
        "description": "Мавизи сиёҳи табиии табобатӣ."
    },
    {
        "name_tj": "Биринҷи Деҳқон", "name_ru": "Рис девзира", "slug": "birinj", "category_slug": "donagiho", 
        "price": Decimal("18.00"), "unit": UnitEnum.kg, "weight": "1 кг",
        "image": "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=300&auto=format&fit=crop",
        "description": "Биринҷи олии ватанӣ барои палов."
    },
    {
        "name_tj": "Лубиёи сурх", "name_ru": "Фасоль красная", "slug": "lubiyo", "category_slug": "donagiho", 
        "price": Decimal("14.00"), "unit": UnitEnum.kg, "weight": "1 кг",
        "image": "https://images.unsplash.com/photo-1551462147-ff29053bfc14?q=80&w=300&auto=format&fit=crop",
        "description": "Лубиёи сурхи серғизо."
    },
    # Маҳсулоти ширӣ
    {
        "name_tj": "Шири тоза", "name_ru": "Молоко свежее", "slug": "shir", "category_slug": "shiri", 
        "price": Decimal("8.50"), "unit": UnitEnum.l, "weight": "1 л",
        "image": "https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=300&auto=format&fit=crop",
        "description": "Шири гови табиӣ."
    },
    {
        "name_tj": "Қурути дурушт", "name_ru": "Курут твердый", "slug": "quruti-durusht", "category_slug": "shiri", 
        "price": Decimal("25.00"), "unit": UnitEnum.piece, "weight": "10 дона",
        "image": "https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80&w=300&auto=format&fit=crop",
        "description": "Қурути шӯри анъанавӣ."
    },
    {
        "name_tj": "Қурути қаймоқӣ", "name_ru": "Курут сливочный", "slug": "quruti-qaymoqi", "category_slug": "shiri", 
        "price": Decimal("30.00"), "unit": UnitEnum.piece, "weight": "10 дона",
        "image": "https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80&w=300&auto=format&fit=crop",
        "description": "Қурути мулоими қаймоқдор."
    },
    {
        "name_tj": "Қурути мурчдор", "name_ru": "Курут с перцем", "slug": "quruti-murchdor", "category_slug": "shiri", 
        "price": Decimal("28.00"), "unit": UnitEnum.piece, "weight": "10 дона",
        "image": "https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80&w=300&auto=format&fit=crop",
        "description": "Қурути тунди мурчдор."
    },
    # Чакка
    {
        "name_tj": "Чаккаи Ватанӣ", "name_ru": "Сузьма домашняя", "slug": "chakka", "category_slug": "chakkayu-panir", 
        "price": Decimal("8.00"), "old_price": Decimal("10.00"), "discount": 20, "unit": UnitEnum.g, "weight": "500 гр",
        "image": "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=300&auto=format&fit=crop",
        "description": "Чаккаи ғафси серравған."
    },
    # Кабудӣ
    {
        "name_tj": "Гашнич", "name_ru": "Кинза", "slug": "gashnich", "category_slug": "kabudi", 
        "price": Decimal("2.50"), "unit": UnitEnum.piece, "weight": "1 бандча",
        "image": "https://images.unsplash.com/photo-1556881286-fc6915169721?q=80&w=300&auto=format&fit=crop",
        "description": "Кабудии хушбӯй барои таом."
    },
    {
        "name_tj": "Пиёзи кабуд", "name_ru": "Зеленый лук", "slug": "piyozi-kabud", "category_slug": "kabudi", 
        "price": Decimal("2.00"), "unit": UnitEnum.piece, "weight": "1 бандча",
        "image": "https://images.unsplash.com/photo-1556881286-fc6915169721?q=80&w=300&auto=format&fit=crop",
        "description": "Пиёзи кабуди навчида."
    },
    # Асал
    {
        "name_tj": "Асали кӯҳии табиӣ", "name_ru": "Мед горный натуральный", "slug": "asali-kuhi", "category_slug": "asal", 
        "price": Decimal("65.00"), "unit": UnitEnum.g, "weight": "500 гр",
        "image": "https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=300&auto=format&fit=crop",
        "description": "Асали кӯҳии тоза аз дараҳои болооб."
    },
    {
        "name_tj": "Асали гулҳо", "name_ru": "Мед цветочный", "slug": "asali-gulho", "category_slug": "asal", 
        "price": Decimal("55.00"), "unit": UnitEnum.g, "weight": "500 гр",
        "image": "https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=300&auto=format&fit=crop",
        "description": "Асали гулҳои тобистона."
    },
    # Шириниҳо
    {
        "name_tj": "Конфетаҳои омехта (Микс)", "name_ru": "Смесь конфет", "slug": "konfetahoi-miks", "category_slug": "shiriniho", 
        "price": Decimal("45.00"), "unit": UnitEnum.kg, "weight": "1 кг",
        "image": "https://images.unsplash.com/photo-1581798459219-318e76aecc7b?q=80&w=300&auto=format&fit=crop",
        "description": "Конфетаҳои шоколадӣ ва карамелӣ."
    },
    {
        "name_tj": "Шоколадӣ сиёҳ", "name_ru": "Шоколад черный", "slug": "shokolad", "category_slug": "shiriniho", 
        "price": Decimal("10.00"), "unit": UnitEnum.g, "weight": "100 гр",
        "image": "https://images.unsplash.com/photo-1548907040-4d42b52145ca?q=80&w=300&auto=format&fit=crop",
        "description": "Шоколади сиёҳ бо 70% какао."
    },
    # Нӯшокиҳо
    {
        "name_tj": "RC Cola", "name_ru": "РК Кола", "slug": "rc-cola", "category_slug": "nushokiho", 
        "price": Decimal("9.50"), "unit": UnitEnum.l, "weight": "1.5 л",
        "image": "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=300&auto=format&fit=crop",
        "description": "Нӯшокии газноки ташнашикан."
    },
    {
        "name_tj": "Coca-Cola", "name_ru": "Кока-Кола", "slug": "coca-cola", "category_slug": "nushokiho", 
        "price": Decimal("10.00"), "unit": UnitEnum.l, "weight": "1.5 л",
        "image": "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=300&auto=format&fit=crop",
        "description": "Кока-Колаи классикӣ."
    },
    {
        "name_tj": "Fuse Tea", "name_ru": "Фьюз Ти", "slug": "fuse-tea", "category_slug": "nushokiho", 
        "price": Decimal("8.00"), "unit": UnitEnum.l, "weight": "1.5 л",
        "image": "https://images.unsplash.com/photo-1556881286-fc6915169721?q=80&w=300&auto=format&fit=crop",
        "description": "Чойи яхдони Fuse Tea бо таъми шафтолу."
    },
]

async def seed():
    await init_db()
    async with AsyncSessionLocal() as session:
        # Clear child tables first to avoid foreign key violations
        await session.execute(delete(Review))
        await session.execute(delete(Favorite))
        await session.execute(delete(CartItem))
        await session.execute(delete(OrderItem))
        await session.execute(delete(ProductImage))
        await session.execute(delete(Product))
        await session.execute(delete(Category))
        await session.commit()

        # Seed categories
        category_map = {}
        for cat in CATEGORIES:
            db_cat = Category(
                name_tj=cat["name_tj"],
                name_ru=cat["name_ru"],
                slug=cat["slug"],
                icon_url=cat["icon_url"],
                image_url=None,
                parent_id=None,
                sort_order=cat["sort_order"],
                is_active=True
            )
            session.add(db_cat)
            category_map[cat["slug"]] = db_cat
        
        await session.commit()

        # Seed products
        for prod in PRODUCTS:
            cat_obj = category_map.get(prod["category_slug"])
            db_prod = Product(
                name_tj=prod["name_tj"],
                name_ru=prod["name_ru"],
                slug=prod["slug"],
                description_tj=prod["description"],
                description_ru=prod["description"],
                category_id=cat_obj.id if cat_obj else None,
                brand="EcoMarket",
                sku=f"SKU-{prod['slug'].upper()}",
                price=prod["price"],
                old_price=prod.get("old_price"),
                discount_percent=prod.get("discount"),
                unit=prod["unit"],
                weight_options=[prod["weight"]],
                stock_quantity=100,
                is_in_stock=True,
                is_active=True,
                is_featured=(prod.get("discount") is not None),
                is_new=(prod["slug"] in ["gulkaram", "fuse-tea", "shokolad"]),
                badge=BadgeEnum.ТОЗА if prod.get("discount") is None else None,
                country_of_origin="Таджикистан",
                shelf_life_days=30,
                tags=["organic"] if prod.get("discount") else ["food"],
            )
            session.add(db_prod)
            
            # Flush to get product ID for image association
            await session.flush()
            
            db_img = ProductImage(
                product_id=db_prod.id,
                image_url=prod["image"],
                sort_order=1,
                is_main=True
            )
            session.add(db_img)

        await session.commit()
        print("Database seeded successfully with EcoMarket catalog (No meat products)!")

if __name__ == "__main__":
    asyncio.run(seed())
