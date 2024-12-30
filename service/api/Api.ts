import axios from 'axios';

export const api = axios.create({
	baseURL: 'https://apihml.codecrafterrs.com.br/api/v1',
	timeout: 30000,
	headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use(
	config => {
		const token = localStorage.getItem('token');
		if (token) {
			config.headers.Authorization = `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJjbGllbnRlLnRlc3RAZ21haWwuY29tIiwianRpIjoiZjczZjI3MDctNmM2NS00ZmJjLWFmOGEtYWY2NGE2NDI0Yzk0IiwiaHR0cDovL3NjaGVtYXMubWljcm9zb2Z0LmNvbS93cy8yMDA4LzA2L2lkZW50aXR5L2NsYWltcy9yb2xlIjpbIlN1cGVyIEFkbWluIiwiQWRtaW4iLCJDbGllbnQiLCJNb2RlcmF0b3IiLCJTdXBwb3J0IiwiRGV2ZWxvcGVyIiwiQW5hbHlzdCIsIlZlbmRvciIsIkd1ZXN0Il0sImV4cCI6MTczNTU4NTkxNSwiaXNzIjoieW91ci1pc3N1ZXItaGVyZSIsImF1ZCI6InlvdXItYXVkaWVuY2UtaGVyZSJ9.kxOS2DS5Gn08KYiy_vUA2vuswStwiNyuSrB9Xkr25Ok`;
		}
		return config;
	},
	error => {
		return Promise.reject(error);
	}
);
