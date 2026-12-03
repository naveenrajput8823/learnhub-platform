
export function saveAccessToken(
  token: string,
  rememberMe: boolean,
  expiresIn: number
) {
  const encodedToken = encodeURIComponent(token);

  const secureFlag =
    window.location.protocol === "https:" ? "; Secure" : "";

  const maxAge = rememberMe
    ? `; Max-Age=${expiresIn}`
    : "";

  document.cookie =
    `learnhub_access_token=${encodedToken}; Path=/; SameSite=Lax${maxAge}${secureFlag}`;
}

export function clearAccessToken() {
  document.cookie =
    "learnhub_access_token=; Path=/; Max-Age=0; SameSite=Lax";
}
