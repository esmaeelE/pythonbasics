# Django Forms & Validation

*Build and validate HTML forms with Django's forms framework.*

---

## Learning Objectives

After this chapter, you will be able to:
- Create `Form` and `ModelForm` classes
- Validate user input server-side
- Render forms in templates
- Use formsets for multiple instances

**Prerequisites:** [Django Views](./django-views.md), [Django Models](./django-models.md)

---

## Basic Form

```python
from django import forms

class ContactForm(forms.Form):
    name = forms.CharField(max_length=100)
    email = forms.EmailField()
    message = forms.CharField(widget=forms.Textarea)
```

## ModelForm

```python
from django import forms
from .models import Post

class PostForm(forms.ModelForm):
    class Meta:
        model = Post
        fields = ["title", "content", "author"]
```

## Handling in a view

```python
from django.shortcuts import render, redirect

def create_post(request):
    if request.method == "POST":
        form = PostForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect("blog:post_list")
    else:
        form = PostForm()
    return render(request, "blog/post_form.html", {"form": form})
```

## Template

```html
<form method="post">
  {% csrf_token %}
  {{ form.as_p }}
  <button type="submit">Save</button>
</form>
```

## Custom validation

```python
class PostForm(forms.ModelForm):
    class Meta:
        model = Post
        fields = ["title", "content"]

    def clean_title(self):
        title = self.cleaned_data["title"]
        if "spam" in title.lower():
            raise forms.ValidationError("No spam allowed")
        return title

    def clean(self):
        cleaned_data = super().clean()
        title = cleaned_data.get("title")
        content = cleaned_data.get("content")
        if title and content and title == content:
            raise forms.ValidationError("Title and content must differ")
        return cleaned_data
```

## Exercises

### Exercise 1: Contact Form

Create a contact form with name, email, subject, and message fields. Add validation that email must contain `@` and message must be at least 10 characters.

<details>
<summary>Solution</summary>

```python
from django import forms

class ContactForm(forms.Form):
    name = forms.CharField(max_length=100, widget=forms.TextInput(attrs={
        "class": "form-control",
        "placeholder": "Your name"
    }))
    email = forms.EmailField(widget=forms.EmailInput(attrs={
        "class": "form-control",
        "placeholder": "you@example.com"
    }))
    subject = forms.CharField(max_length=200)
    message = forms.CharField(min_length=10, widget=forms.Textarea(attrs={
        "rows": 5
    }))

    def clean_message(self):
        message = self.cleaned_data["message"]
        if len(message) < 10:
            raise forms.ValidationError("Message must be at least 10 characters")
        return message
```

```python
# View
def contact(request):
    if request.method == "POST":
        form = ContactForm(request.POST)
        if form.is_valid():
            # Send email or save to database
            send_mail(
                form.cleaned_data["subject"],
                form.cleaned_data["message"],
                form.cleaned_data["email"],
                ["admin@example.com"],
            )
            return redirect("contact-success")
    else:
        form = ContactForm()
    return render(request, "contact.html", {"form": form})
```

</details>

### Exercise 2: ModelForm with Custom Widget

Create a `ModelForm` for `Post` that uses a rich text editor widget for the content field:

<details>
<summary>Solution</summary>

```python
from django import forms
from .models import Post

class PostForm(forms.ModelForm):
    class Meta:
        model = Post
        fields = ["title", "content", "category"]
        widgets = {
            "title": forms.TextInput(attrs={"class": "form-control"}),
            "content": forms.Textarea(attrs={"class": "form-control", "rows": 10}),
            "category": forms.Select(attrs={"class": "form-select"}),
        }
        labels = {
            "title": "Post Title",
            "content": "Post Content",
        }
        help_texts = {
            "title": "Choose a descriptive title.",
        }
```

</details>

## Next Steps

- [Django Views](./django-views.md) — Wire forms to views
- [Django Auth](./django-auth.md) — User forms
- [Django Models](./django-models.md) — ModelForm source
- [Django Admin](./django-admin.md) — Admin forms