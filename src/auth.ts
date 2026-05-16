import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      authorize: async (credentials) => {
        // Mock users for testing
        const users = [
          { id: "1", email: "user@ikenga.tech", password: "user123", role: "USER" },
          { id: "2", email: "admin@ikenga.tech", password: "admin123", role: "ADMIN" }
        ];
        const user = users.find(u => u.email === credentials.email && u.password === credentials.password);
        if (!user) return null;
        return { id: user.id, email: user.email, role: user.role };
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }: any) {
      if (user) token.role = user.role;
      return token;
    },
    async session({ session, token }: any) {
      if (session.user) session.user.role = token.role;
      return session;
    }
  }
});
