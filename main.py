# استيراد FastAPI لإنشاء API
from fastapi import FastAPI

# BaseModel لإنشاء نموذج بيانات مع validation
from pydantic import BaseModel

# لاستعمال List في typing
from typing import List

# إنشاء التطبيق
app = FastAPI()


# -------------------------
# نموذج البيانات
# -------------------------
class Article(BaseModel):
    id: int          # معرف المنتج
    name: str        # اسم المنتج
    price: float     # السعر
    in_stock: bool   # هل المنتج متوفر


# -------------------------
# قاعدة بيانات مؤقتة (List)
# -------------------------
articles: List[Article] = [
    Article(id=1, name="Coque iPhone", price=25.0, in_stock=True),
    Article(id=2, name="Chargeur rapide", price=40.0, in_stock=True),
    Article(id=3, name="Ecouteurs Bluetooth", price=80.0, in_stock=False)
]


# -------------------------
# الصفحة الرئيسية
# -------------------------
@app.get("/")
def home():
    return {"message": "API Accessoires Téléphoniques"}


# -------------------------
# عرض جميع المقالات
# -------------------------
@app.get("/articles", response_model=List[Article])
def get_articles():
    return articles


# -------------------------
# إضافة مقال جديد
# -------------------------
@app.post("/articles", response_model=Article)
def add_article(article: Article):
    articles.append(article)
    return article