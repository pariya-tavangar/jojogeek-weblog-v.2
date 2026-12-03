from django.shortcuts import render


def home(request):
    return render(request, 'blog/home.html')


def archives(request):
    return render(request, 'blog/archives.html')


def post_detail(request):
    return render(request, 'blog/post_detail.html')


def categories(request):
    return render(request, 'blog/categories.html')


def about(request):
    return render(request, 'blog/about.html')


def journal(request):
    return render(request, 'blog/journal.html')