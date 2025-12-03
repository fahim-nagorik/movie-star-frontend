import React from "react";

const LoginPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string; cleanup?: string }>;
}) => {
  const params = await searchParams;
  const { redirect, cleanup } = params;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Login</h1>
        <p className="text-muted-foreground mt-2">
          Login to your Movie Star account
        </p>
      </div>
      <div className="text-sm text-muted-foreground">
        <p>Login form implementation coming soon</p>
        {redirect && <p>Redirect to: {redirect}</p>}
        {cleanup && <p>Cleanup: {cleanup}</p>}
      </div>
    </div>
  );
};

export default LoginPage;

