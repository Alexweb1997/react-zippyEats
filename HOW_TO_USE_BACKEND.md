# 🚀 How to Use the ZippyEats Backend

## ✅ Quick Start (3 Steps)

### **Step 1: Sign Up**
1. Click "Get Started" on the splash screen
2. Click "Sign Up"
3. Enter your details:
   - Name: `Your Name`
   - Email: `test@example.com`
   - Password: `password123`
4. Click "Sign Up"
5. You'll see a confirmation screen (email is auto-confirmed for testing)
6. Click "Continue to Sign In"

### **Step 2: Sign In**
1. Enter the same credentials:
   - Email: `test@example.com`
   - Password: `password123`
2. Click "Sign In"
3. ✅ You're now logged in!

### **Step 3: Test Features**
Now you can:
- ✅ **Add favorites** - Heart icons will sync to backend
- ✅ **Place orders** - Orders saved to your account
- ✅ **Leave reviews** - Reviews persist across sessions
- ✅ **View order history** - All your past orders

---

## 📝 Current Status: **DEMO MODE**

### **What Works Now:**
✅ Sign up creates real accounts in Supabase  
✅ Sign in with email/password  
✅ Email auto-confirmed (no SMTP needed)  
✅ Session management  
✅ All data persists in database  

### **Email Confirmation:**
📧 **In Demo Mode:** Emails are auto-confirmed instantly (no actual email sent)  
📧 **For Production:** Configure SMTP in Supabase dashboard to send real emails

---

## 🔧 Backend Features Available

### **1. Authentication**
- ✅ User signup
- ✅ User signin
- ✅ Session persistence
- ✅ Auto-confirmed emails (demo)

### **2. Data Persistence**
- ✅ User profiles stored
- ✅ Orders saved per user
- ✅ Favorites synced
- ✅ Reviews persisted

### **3. API Endpoints**
All these are live and working:
- `/auth/signup` - Create account
- `/auth/signin` - Login
- `/restaurants` - Get all restaurants
- `/reviews` - Get/post reviews
- `/favorites` - Manage favorites
- `/orders` - Create/get orders

---

## 🎯 Testing the Backend

### **Test User Creation:**
```
1. Sign up with: test@example.com / password123
2. Check console for "User created" message
3. Sign in with same credentials
4. Check console for "Sign in successful" message
```

### **Test Data Persistence:**
```
1. Add a restaurant to favorites (click heart)
2. Refresh the page
3. Favorites should still be there!
```

### **Test Orders:**
```
1. Add items to cart
2. Complete checkout
3. Go to Orders tab
4. Your order should be saved!
```

---

## 🔐 Security

✅ **Passwords** - Hashed by Supabase (bcrypt)  
✅ **Sessions** - JWT tokens with expiration  
✅ **Authorization** - Protected endpoints require login  
✅ **CORS** - Configured for your app  

---

## 🚀 Production Setup (Optional)

To use real email confirmation:

1. **Go to Supabase Dashboard**
2. Navigate to **Authentication → Email Templates**
3. **Configure SMTP** settings:
   - SMTP Host
   - SMTP Port
   - SMTP User
   - SMTP Password
4. **Update backend** in `/supabase/functions/server/index.tsx`:
   ```typescript
   email_confirm: false  // Change from true to false
   ```
5. Users will now receive real confirmation emails

---

## 📚 Documentation

- **Full API Docs**: See `BACKEND_README.md`
- **Integration Guide**: See `INTEGRATION_EXAMPLE.md`
- **API Utilities**: Check `/src/utils/api.ts`

---

## 🎉 You're All Set!

Your ZippyEats backend is **fully functional** and ready to use!

**Try it now:**
1. Sign up a new account
2. Add some favorites
3. Place an order
4. Leave a review

Everything will be saved to the database! 🚀
