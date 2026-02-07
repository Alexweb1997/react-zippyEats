# 📧 Testing Email Confirmation Flow

## ✅ How the Email Confirmation Works

Your ZippyEats backend now requires **email confirmation** before users can sign in. Since SMTP is not configured in the testing environment, we've added a **simulation button** to test the flow.

---

## 🚀 Testing Steps

### **Step 1: Sign Up**
1. Open the app and click "Get Started"
2. Click "Sign Up"
3. Enter your details:
   - **Name:** `Test User`
   - **Email:** `test@example.com`
   - **Password:** `password123`
4. Click "Sign Up"
5. ✅ Account created in Supabase (unconfirmed)

### **Step 2: Email Confirmation Screen**
You'll be redirected to the **Email Confirmation Screen** which shows:

📧 **"Check Your Email"**
- Displays the email you signed up with
- Shows instructions for confirming via email
- **Testing Mode Box** with a blue button

### **Step 3: Simulate Email Confirmation**
Since no actual email is sent (no SMTP configured), click the blue button:

```
🔗 Simulate Email Confirmation Click
```

**What happens:**
1. Button calls `/auth/confirm-email` endpoint
2. Backend confirms the email in Supabase
3. User status updated to `emailVerified: true`
4. Success message appears
5. Auto-redirect to Sign In screen after 2 seconds

### **Step 4: Sign In**
1. You're now on the Sign In screen
2. Enter the same credentials:
   - **Email:** `test@example.com`
   - **Password:** `password123`
3. Click "Sign In"
4. ✅ **Success!** You're now logged in with a confirmed account

### **Step 5: Data is Stored**
Now that your email is confirmed:
- ✅ Your orders will be saved
- ✅ Your favorites will persist
- ✅ Your reviews will be stored
- ✅ Your profile is active

---

## 🔄 Complete Flow Diagram

```
┌─────────────┐
│   Sign Up   │
└──────┬──────┘
       │
       ▼
┌──────────────────────────┐
│ Account Created          │
│ (emailVerified: false)   │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ Email Confirmation       │
│ Screen                   │
│                          │
│ [Simulate Confirmation]  │ ◄─── Click this button
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ Backend Confirms Email   │
│ (emailVerified: true)    │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ Redirect to Sign In      │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ Sign In with Confirmed   │
│ Account                  │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│ ✅ Full Access           │
│ Data is now stored!      │
└──────────────────────────┘
```

---

## ⚠️ What Happens Without Confirmation?

If you try to sign in **before** clicking the confirmation button:

❌ **Sign In Fails** with error:
```
"Email not confirmed"
```

**Why?**
- Supabase requires email verification
- Your account exists but is in "unconfirmed" state
- No data will be stored for unconfirmed accounts

**Solution:**
- Go back to the Email Confirmation screen
- Click the "Simulate Email Confirmation Click" button
- Then sign in

---

## 🎯 Backend Behavior

### **On Sign Up:**
```typescript
POST /auth/signup
{
  email: "test@example.com",
  password: "password123",
  name: "Test User"
}

Response:
- User created in Supabase (unconfirmed)
- Stored in KV: user:{userId} with emailVerified: false
- Stored in KV: pending_confirmation:{email}
```

### **On Email Confirmation:**
```typescript
POST /auth/confirm-email
{
  email: "test@example.com"
}

Response:
- Supabase user updated: email_confirm = true
- KV updated: user:{userId} with emailVerified: true
- KV deleted: pending_confirmation:{email}
```

### **On Sign In:**
```typescript
POST /auth/signin
{
  email: "test@example.com",
  password: "password123"
}

Response:
- ✅ Success if email confirmed
- ❌ Error if email not confirmed
- Returns: { session, user }
```

---

## 🔧 For Production (Real Emails)

To send actual confirmation emails:

### **1. Configure SMTP in Supabase Dashboard:**
1. Go to **Supabase Dashboard**
2. Navigate to **Authentication → Email Templates**
3. Configure **SMTP Settings**:
   - SMTP Host: `smtp.gmail.com` (or your provider)
   - SMTP Port: `587`
   - SMTP User: Your email
   - SMTP Password: Your password/app password

### **2. Remove Test Endpoint:**
Delete or disable the `/auth/confirm-email` endpoint in production

### **3. Update Email Templates:**
Customize the confirmation email template in Supabase

### **4. Users Will:**
- Sign up
- Receive actual confirmation email
- Click link in email
- Get redirected to your app
- Sign in with confirmed account

---

## 📝 Testing Checklist

- [ ] Sign up with new email
- [ ] See email confirmation screen
- [ ] Click "Simulate Email Confirmation Click"
- [ ] See success message
- [ ] Auto-redirect to sign in
- [ ] Sign in with confirmed account
- [ ] Check that data persists (favorites, orders, etc.)

---

## 🎉 Summary

✅ **Email confirmation is required** for testing  
✅ **Blue button simulates** clicking email link  
✅ **Data only stored** after confirmation  
✅ **Production-ready** - just add SMTP  

**Your backend now properly tests the email confirmation flow!** 🚀📧
