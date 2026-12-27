document.addEventListener('DOMContentLoaded', function() {
    // ===== DOM Elements =====
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    const sidebarClose = document.getElementById('sidebarClose');
    const profileDropdown = document.getElementById('profileDropdown');
    const profileDropdownMenu = document.getElementById('profileDropdownMenu');
    const contentArea = document.getElementById('contentArea');
    const themeToggle = document.querySelector('.theme-toggle');
    const html = document.documentElement;
    const sidebarMenuToggle = document.querySelector('.sidebar-menu-toggle');

    // ===== Profile Dropdown =====
    // ===== Profile Dropdown =====
    profileDropdown.addEventListener('click', function(e) {
        e.stopPropagation();
        const isVisible = profileDropdownMenu.style.display === 'block';
        profileDropdownMenu.style.display = isVisible ? 'none' : 'block';
        sidebar.classList.remove('active');
    });

    // ===== Sidebar Functionality =====
    menuToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        sidebar.classList.toggle('active');
        profileDropdownMenu.style.display = 'none'; 
    });

    sidebarClose.addEventListener('click', function(e) {
        e.stopPropagation();
        sidebar.classList.remove('active');
    });

    if (sidebarMenuToggle) {
        sidebarMenuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            sidebar.classList.remove('active');
        });
    }

    document.addEventListener('click', function(e) {
        if (!profileDropdown.contains(e.target) && !profileDropdownMenu.contains(e.target)) {
            profileDropdownMenu.style.display = 'none';
        }
        if (!sidebar.contains(e.target) && e.target !== menuToggle) {
            sidebar.classList.remove('active');
        }
    });

    // ===== Theme Toggling =====
    initializeTheme();

    // ===== Content Loading =====
    loadContent('home'); // Load home.html by default

    document.querySelectorAll('.sidebar-menu a').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const contentName = this.getAttribute('data-content');
            loadContent(contentName);
        });
    });

    // ===== Functions =====
    function initializeTheme() {
    if (!themeToggle) return;
        const savedTheme = localStorage.getItem('vws-theme') || sessionStorage.getItem('theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

        // Set initial theme
        const isDark = savedTheme === 'dark' || (!savedTheme && systemPrefersDark);
        html.classList.toggle('dark-mode', isDark);
        themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';

        themeToggle.addEventListener('click', function() {
            const isDark = html.classList.toggle('dark-mode');
            themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
            localStorage.setItem('vws-theme', isDark ? 'dark' : 'light');
            sessionStorage.setItem('theme', isDark ? 'dark' : 'light');

            fetch('/set-theme', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ theme: isDark ? 'dark' : 'light' })
            }).catch(err => console.error('Theme sync failed:', err));
        });
    }

    function setupCopyButtons() {
        document.querySelectorAll('.copy-btn').forEach(button => {
            button.removeEventListener('click', copyTextHandler);
            button.addEventListener('click', copyTextHandler);
        });
    }

    function copyTextHandler() {
        const text = this.getAttribute('data-text');
        navigator.clipboard.writeText(text).then(() => {
            const icon = this.querySelector('i');
            if (icon) {
                icon.classList.replace('fa-copy', 'fa-check');
                setTimeout(() => icon.classList.replace('fa-check', 'fa-copy'), 2000);
            }
        }).catch(err => console.error('Failed to copy:', err));
    }

    function setupRegistrationModal() {
        const registerBtn = document.getElementById('registerBtn');
        const registrationModal = document.getElementById('registrationModal');
        if (!registerBtn || !registrationModal) return;

        const closeBtn = registrationModal.querySelector('.close-btn');
        const form = document.getElementById('registrationForm');

        registerBtn.addEventListener('click', function(e) {
            e.preventDefault();
            registrationModal.style.display = 'block';
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', () => registrationModal.style.display = 'none');
        }

        window.addEventListener('click', function(event) {
            if (event.target === registrationModal) registrationModal.style.display = 'none';
        });

        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                const email = document.getElementById('email').value;
                if (!email.includes('@')) {
                    alert('Please enter a valid email address');
                    return;
                }

                fetch('/register-event', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email })
                })
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        registrationModal.style.display = 'none';
                        showToast('Registration successful!');
                        form.reset();
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                    alert('Registration failed. Please try again.');
                });
            });
        }
    }

    function setupRequirementsModal() {
        const contactBtn = document.querySelector('.contact-btn');
        const requirementsModal = document.getElementById('requirementsModal');
        if (!contactBtn || !requirementsModal) return;

        const closeBtn = requirementsModal.querySelector('.close-btn');
        const form = document.getElementById('requirementsForm');

        contactBtn.addEventListener('click', function(e) {
            e.preventDefault();
            requirementsModal.style.display = 'block';
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', () => requirementsModal.style.display = 'none');
        }

        window.addEventListener('click', function(event) {
            if (event.target === requirementsModal) requirementsModal.style.display = 'none';
        });

        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                const formData = {
                    email: document.getElementById('reqEmail').value,
                    phone: document.getElementById('reqPhone').value,
                    cpu: document.getElementById('reqCPU').value,
                    storage: document.getElementById('reqStorage').value,
                    os: document.getElementById('reqOS').value
                };

                if (!formData.email || !formData.phone || !formData.cpu || !formData.storage || !formData.os) {
                    alert('Please fill in all fields');
                    return;
                }

                const submitBtn = form.querySelector('.submit-btn');
                const originalText = submitBtn.textContent;
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

                fetch('/save-requirements', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                })
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        requirementsModal.style.display = 'none';
                        showToast('Requirements submitted successfully!');
                        form.reset();
                    } else {
                        alert('Error: ' + (data.message || 'Please try again'));
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                    alert('Submission failed. Please try again.');
                })
                .finally(() => {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                });
            });
        }
    }

    function setupQuickAccessButtons() {
        document.querySelectorAll('.quick-btn').forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const service = this.textContent.trim().toLowerCase().replace(/\s+/g, '-');
                if (service === 'compute-engine') {
                    loadContent('compute'); // Load compute.html for Compute Engine
                } else {
                    loadContent(service); // Load other services
                }
            });
        });
    }

    function setupViewAllButton() {
        const viewAllBtn = document.querySelector('.view-all-btn');
        if (viewAllBtn) {
            viewAllBtn.addEventListener('click', () => loadContent('all-products'));
        }
    }

    function setupCreateInstanceModal() {
        const createBtn = document.querySelector('.create-btn');
        const createInstanceModal = document.getElementById('createInstanceModal');
        if (!createBtn || !createInstanceModal) return;

        const closeBtn = createInstanceModal.querySelector('.close-btn');
        const form = document.getElementById('createInstanceForm');

        createBtn.addEventListener('click', function(e) {
            e.preventDefault();
            createInstanceModal.style.display = 'block';
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', () => createInstanceModal.style.display = 'none');
        }

        window.addEventListener('click', function(event) {
            if (event.target === createInstanceModal) createInstanceModal.style.display = 'none';
        });

        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                const arch = document.getElementById('arch').value;
                const os = document.getElementById('os').value;
                const instanceCount = document.getElementById('howmanyinstances').value;
                const keyName = document.getElementById('keyname').value;
                const instanceName = document.getElementById('instanceName').value;
                const regionName = document.getElementById('regionname').value;
                const machineType = document.getElementById('machineType').value;
                const diskSize = document.getElementById('diskSize').value;
            

                const amiIdList = {
                    arch_x86: {
                        linux: 'ami-002f6e91abff6eb96',
                        ubuntu: 'ami-0e35ddab05955cf57',
                    },
                    arch_arm: {
                        linux: 'ami-0515da4bec0819859',
                        ubuntu: 'ami-0429d68a1cd41ca80',
                    }
                }
                let amiId = null;
                if (arch === "x86") {
                    if (os === "linux") amiId = amiIdList.arch_x86.linux;
                    else amiId = amiIdList.arch_x86.ubuntu;
                } else if (arch === "Arm") {
                    if (os === "linux") amiId = amiIdList.arch_arm.linux;
                    else amiId = amiIdList.arch_arm.ubuntu;
                }
                // const instanceName = document.getElementById('instanceName').value;
                if (!instanceName) {
                    alert('Please enter an instance name');
                    return;
                }
                //TEST: Fetch request to create an instance
                fetch('/create_instance', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ amiId, instanceCount, keyName, instanceName, regionName, machineType, diskSize })
                })
                    .then(res => console.log('Response:', res))
                    .then(data => console.log('Instance created:', data))
                    .catch(err => console.error(err));
                createInstanceModal.style.display = 'none';
                showToast(`Your ${instanceName} instance created successfully!`);
                form.reset();
            });
        }
    }

    function setupActionButtons() {
        document.querySelectorAll('.action-btn').forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const buttonText = this.textContent.trim().toLowerCase().replace(/\s+/g, '-');
                if (buttonText === 'create-a-vm') {
                    loadContent('compute'); // Load compute.html when "Create a VM" is clicked
                } else if (buttonText === 'create-a-storage-bucket') {
                    loadContent('storage'); // Load storage.html when "Create a Storage Bucket" is clicked
                }
                // Add other button actions as needed (e.g., Use API Services, Deploy an application)
            });
        });
    }

    function setupCreateBucketModal() {
        const createBucketBtn = document.getElementById('createBucketBtn');
        const createBucketModal = document.getElementById('createBucketModal');
        if (!createBucketBtn || !createBucketModal) return;

        createBucketBtn.addEventListener('click', function(e) {
            e.preventDefault();
            createBucketModal.style.display = 'block';
        });

        const closeBtn = createBucketModal.querySelector('.close-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => createBucketModal.style.display = 'none');
        }

        window.addEventListener('click', function(event) {
            if (event.target === createBucketModal) createBucketModal.style.display = 'none';
        });

        const form = document.getElementById('createBucketForm');
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                const bucketName = document.getElementById('bucketName').value;
                if (!bucketName) {
                    alert('Please enter a bucket name');
                    return;
                }
                const region = document.getElementById('region').value;

                fetch('/create_s3', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ bucketName, region })
                })
                    .then(res => console.log('Response:', res))
                    .then(data => console.log('Bucket created:', data))
                    .catch(err => console.error(err));

                createBucketModal.style.display = 'none';
                showToast(`Bucket "${bucketName}" created successfully!`);
                form.reset();
            });
        }
    }

    function loadContent(contentName) {
        fetch(`/load-content/${contentName}`)
            .then(response => {
                if (!response.ok) throw new Error('Network response was not ok');
                return response.text();
            })
            .then(html => {
                contentArea.innerHTML = html;
                // Reinitialize all dynamic content functionality
                setupCopyButtons();
                setupRegistrationModal();
                setupRequirementsModal();
                setupQuickAccessButtons();
                setupViewAllButton();
                setupCreateInstanceModal();
                setupActionButtons();
                setupCreateBucketModal(); // Initialize create bucket modal
                if (window.innerWidth < 768) {
                    sidebar.classList.remove('active');
                }
            })
            .catch(error => {
                console.error('Error loading content:', error);
                contentArea.innerHTML = `
                    <div class="error-message">
                        <p>Error loading content. Please try again.</p>
                        <button onclick="loadContent('home')">Reload</button>
                    </div>
                `;
            });
    }

    function showToast(message) {
        const existingToast = document.querySelector('.toast');
        if (existingToast) existingToast.remove();

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        document.body.appendChild(toast);

        // Show the toast with animation
        setTimeout(() => {
            toast.classList.add('show');
        }, 10);

        // Hide and remove the toast
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => document.body.removeChild(toast), 300);
        }, 3000);
    }

    // Make loadContent globally available
    window.loadContent = loadContent;
});