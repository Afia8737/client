const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
export async function api(path, options={}) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('ml_token') : null;
  const headers = {...(options.body instanceof FormData ? {} : {'Content-Type':'application/json'}), ...(token ? {Authorization:`Bearer ${token}`} : {}), ...options.headers};
  const res = await fetch(`${API}${path}`, {...options, headers, cache:'no-store'});
  const data = await res.json().catch(()=>({message:'Unexpected server response'}));
  if(!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}
export { API };
