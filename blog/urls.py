from django.urls import path
from . import views

app_name = 'blog'

urlpatterns = [
    path('', views.home, name='home'),
    path('archives/', views.archives, name='archives'),
    path("post/<slug:slug>/",views.post_detail,name="post_detail"),
    path('categories/', views.categories, name='categories'),
    # path('about/', views.about, name='about'),
    # path('journal/', views.journal, name='journal'),
]