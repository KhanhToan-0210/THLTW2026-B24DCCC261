export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},
	{
		path: '/todo-list',
		name: 'TodoList',
		icon: 'OrderedListOutlined',
		component: './TodoList',
	},
	{
        path: '/doan-so',
        name: 'Đoán Số',
        icon: 'QuestionCircleOutlined',
        component: './DoanSo',
    },
	{
        path: '/quan-ly-hoc-tap',
        name: 'Quản Lý Học Tập',
        icon: 'BookOutlined',
        component: './QuanLyHocTap',
    },
	{
        path: '/keo-bua-bao',
        name: 'Kéo Búa Bao',
        icon: 'TrophyOutlined', // Icon chiếc cúp
        component: './KeoBuaBao',
    },
	{
        path: '/ngan-hang-cau-hoi',
        name: 'Ngân hàng Câu hỏi',
        icon: 'DatabaseOutlined', 
        component: './NganHangCauHoi',
    },
	{
        path: '/dat-lich-dich-vu',
        name: 'Quản lý Dịch vụ',
        icon: 'ScheduleOutlined', 
        component: './DatLichDichVu',
    },
	{
        path: '/quan-ly-van-bang',
        name: 'Quản lý Văn bằng',
        icon: 'SafetyCertificateOutlined', 
        component: './QuanLyVanBang',
    },
	{
    	path: '/quan-ly-cau-lac-bo',
    	name: 'Quản lý Câu lạc bộ',
    	icon: 'TeamOutlined', 
    	component: './QuanLyCauLacBo',
	},
	{
    path: '/ke-hoach-du-lich',
    name: 'Kế hoạch Du lịch',
    icon: 'CompassOutlined', 
    component: './LapKeHoachDuLich',
	},
	{
    path: '/quan-ly-khoa-hoc',
    name: 'Quản lý Khóa học',
    icon: 'BookOutlined', 
    component: './QuanLyKhoaHoc',
	},
	{
    path: '/quan-ly-blog',
    name: 'Quản lý Blog',
    icon: 'EditOutlined', 
    component: './QuanLyBlog',
	},
	{
    path: '/theo-doi-suc-khoe',
    name: 'Sức khỏe & Thể dục',
    icon: 'HeartOutlined', 
    component: './TheoDoiSucKhoe',
	},
	{
    path: '/quan-ly-cong-viec',
    name: 'Quản lý Công việc',
    icon: 'ProjectOutlined', 
    component: './QuanLyCongViec',
	},
	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];
