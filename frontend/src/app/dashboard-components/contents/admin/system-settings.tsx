import { useState, useEffect } from 'react';
import { heroIconsMap } from '@/public/icons';

// Define types for settings
type GeneralSettings = {
    systemName: string;
    systemDescription: string;
    systemLogo: string;
    maintenanceMode: boolean;
    registrationEnabled: boolean;
    maxUsersPerRole: {
        STUDENT: number;
        PROFESSOR: number;
        ASSISTANT: number;
        SECRETARY: number;
    };
};

type SecuritySettings = {
    passwordMinLength: number;
    passwordRequireSpecialChars: boolean;
    passwordRequireNumbers: boolean;
    passwordRequireUppercase: boolean;
    sessionTimeout: number;
    maxLoginAttempts: number;
    twoFactorEnabled: boolean;
    ipWhitelisting: boolean;
    allowedIPs: string[];
};

type EmailSettings = {
    smtpHost: string;
    smtpPort: number;
    smtpUsername: string;
    smtpPassword: string;
    smtpEncryption: 'none' | 'tls' | 'ssl';
    fromEmail: string;
    fromName: string;
    emailNotificationsEnabled: boolean;
};

type DatabaseSettings = {
    backupEnabled: boolean;
    backupFrequency: 'daily' | 'weekly' | 'monthly';
    backupRetentionDays: number;
    maxConnections: number;
    queryTimeout: number;
};

type NotificationSettings = {
    emailNotifications: boolean;
    pushNotifications: boolean;
    smsNotifications: boolean;
    notifyAdmins: boolean;
    notifyOnUserRegistration: boolean;
    notifyOnSystemErrors: boolean;
    notifyOnBackupCompletion: boolean;
};

export default function SystemSettings() {
    const [activeTab, setActiveTab] = useState('general');
    const [unsavedChanges, setUnsavedChanges] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [showSuccessMessage, setShowSuccessMessage] = useState(false);

    // Settings state
    const [generalSettings, setGeneralSettings] = useState<GeneralSettings>({
        systemName: 'StudentFlow',
        systemDescription: 'Student Management System',
        systemLogo: '/logo.png',
        maintenanceMode: false,
        registrationEnabled: true,
        maxUsersPerRole: {
            STUDENT: 10000,
            PROFESSOR: 500,
            ASSISTANT: 200,
            SECRETARY: 50
        }
    });

    const [securitySettings, setSecuritySettings] = useState<SecuritySettings>({
        passwordMinLength: 8,
        passwordRequireSpecialChars: true,
        passwordRequireNumbers: true,
        passwordRequireUppercase: true,
        sessionTimeout: 30,
        maxLoginAttempts: 5,
        twoFactorEnabled: false,
        ipWhitelisting: false,
        allowedIPs: []
    });

    const [emailSettings, setEmailSettings] = useState<EmailSettings>({
        smtpHost: 'smtp.gmail.com',
        smtpPort: 587,
        smtpUsername: '',
        smtpPassword: '',
        smtpEncryption: 'tls',
        fromEmail: 'noreply@studentflow.com',
        fromName: 'StudentFlow System',
        emailNotificationsEnabled: true
    });

    const [databaseSettings, setDatabaseSettings] = useState<DatabaseSettings>({
        backupEnabled: true,
        backupFrequency: 'daily',
        backupRetentionDays: 30,
        maxConnections: 100,
        queryTimeout: 30
    });

    const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({
        emailNotifications: true,
        pushNotifications: false,
        smsNotifications: false,
        notifyAdmins: true,
        notifyOnUserRegistration: true,
        notifyOnSystemErrors: true,
        notifyOnBackupCompletion: true
    });

    // Save settings function
    const saveSettings = async () => {
        setIsLoading(true);
        
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // In real implementation, make API calls to save settings
            console.log('Saving settings:', {
                general: generalSettings,
                security: securitySettings,
                email: emailSettings,
                database: databaseSettings,
                notifications: notificationSettings
            });
            
            setUnsavedChanges(false);
            setShowSuccessMessage(true);
            setTimeout(() => setShowSuccessMessage(false), 3000);
        } catch (error) {
            console.error('Error saving settings:', error);
        } finally {
            setIsLoading(false);
        }
    };

    // Reset settings function
    const resetSettings = () => {
        if (confirm('Are you sure you want to reset all settings to default values?')) {
            // Reset to default values
            setGeneralSettings({
                systemName: 'StudentFlow',
                systemDescription: 'Student Management System',
                systemLogo: '/logo.png',
                maintenanceMode: false,
                registrationEnabled: true,
                maxUsersPerRole: {
                    STUDENT: 10000,
                    PROFESSOR: 500,
                    ASSISTANT: 200,
                    SECRETARY: 50
                }
            });
            setUnsavedChanges(true);
        }
    };

    const tabs = [
        { id: 'general', name: 'General', icon: 'HiCog' },
        { id: 'security', name: 'Security', icon: 'HiShieldCheck' },
        { id: 'email', name: 'Email', icon: 'HiEnvelope' },
        { id: 'database', name: 'Database', icon: 'HiCircleStack' },
        { id: 'notifications', name: 'Notifications', icon: 'HiBellAlert' },
        { id: 'system', name: 'System Info', icon: 'HiInformationCircle' }
    ];

    // General Settings Tab
    const GeneralTab = () => (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                        System Name
                    </label>
                    <input
                        type="text"
                        value={generalSettings.systemName}
                        onChange={(e) => {
                            setGeneralSettings(prev => ({ ...prev, systemName: e.target.value }));
                            setUnsavedChanges(true);
                        }}
                        className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded-md focus:border-[#9C6FE4] focus:outline-none"
                    />
                </div>
                
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                        System Description
                    </label>
                    <input
                        type="text"
                        value={generalSettings.systemDescription}
                        onChange={(e) => {
                            setGeneralSettings(prev => ({ ...prev, systemDescription: e.target.value }));
                            setUnsavedChanges(true);
                        }}
                        className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded-md focus:border-[#9C6FE4] focus:outline-none"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center justify-between p-4 bg-[#35323b] rounded-md">
                    <div>
                        <h3 className="text-sm font-medium text-white">Maintenance Mode</h3>
                        <p className="text-xs text-gray-400">Temporarily disable access to the system</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            checked={generalSettings.maintenanceMode}
                            onChange={(e) => {
                                setGeneralSettings(prev => ({ ...prev, maintenanceMode: e.target.checked }));
                                setUnsavedChanges(true);
                            }}
                            className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#9C6FE4]"></div>
                    </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-[#35323b] rounded-md">
                    <div>
                        <h3 className="text-sm font-medium text-white">User Registration</h3>
                        <p className="text-xs text-gray-400">Allow new users to register</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            checked={generalSettings.registrationEnabled}
                            onChange={(e) => {
                                setGeneralSettings(prev => ({ ...prev, registrationEnabled: e.target.checked }));
                                setUnsavedChanges(true);
                            }}
                            className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#9C6FE4]"></div>
                    </label>
                </div>
            </div>

            <div>
                <h3 className="text-lg font-medium text-white mb-4">User Limits by Role</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Object.entries(generalSettings.maxUsersPerRole).map(([role, limit]) => (
                        <div key={role}>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Max {role.toLowerCase()}s
                            </label>
                            <input
                                type="number"
                                value={limit}
                                onChange={(e) => {
                                    setGeneralSettings(prev => ({
                                        ...prev,
                                        maxUsersPerRole: {
                                            ...prev.maxUsersPerRole,
                                            [role]: parseInt(e.target.value) || 0
                                        }
                                    }));
                                    setUnsavedChanges(true);
                                }}
                                className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded-md focus:border-[#9C6FE4] focus:outline-none"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    // Security Settings Tab
    const SecurityTab = () => (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium text-white mb-4">Password Requirements</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Minimum Password Length
                        </label>
                        <input
                            type="number"
                            min="6"
                            max="32"
                            value={securitySettings.passwordMinLength}
                            onChange={(e) => {
                                setSecuritySettings(prev => ({ ...prev, passwordMinLength: parseInt(e.target.value) || 8 }));
                                setUnsavedChanges(true);
                            }}
                            className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded-md focus:border-[#9C6FE4] focus:outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Session Timeout (minutes)
                        </label>
                        <input
                            type="number"
                            min="5"
                            max="480"
                            value={securitySettings.sessionTimeout}
                            onChange={(e) => {
                                setSecuritySettings(prev => ({ ...prev, sessionTimeout: parseInt(e.target.value) || 30 }));
                                setUnsavedChanges(true);
                            }}
                            className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded-md focus:border-[#9C6FE4] focus:outline-none"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    {[
                        { key: 'passwordRequireSpecialChars', label: 'Require Special Characters' },
                        { key: 'passwordRequireNumbers', label: 'Require Numbers' },
                        { key: 'passwordRequireUppercase', label: 'Require Uppercase Letters' },
                        { key: 'twoFactorEnabled', label: 'Enable Two-Factor Authentication' }
                    ].map(({ key, label }) => (
                        <div key={key} className="flex items-center justify-between p-3 bg-[#35323b] rounded-md">
                            <span className="text-sm text-white">{label}</span>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={securitySettings[key as keyof SecuritySettings] as boolean}
                                    onChange={(e) => {
                                        setSecuritySettings(prev => ({ ...prev, [key]: e.target.checked }));
                                        setUnsavedChanges(true);
                                    }}
                                    className="sr-only peer"
                                />
                                <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#9C6FE4]"></div>
                            </label>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="text-lg font-medium text-white mb-4">Access Control</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Max Login Attempts
                        </label>
                        <input
                            type="number"
                            min="3"
                            max="10"
                            value={securitySettings.maxLoginAttempts}
                            onChange={(e) => {
                                setSecuritySettings(prev => ({ ...prev, maxLoginAttempts: parseInt(e.target.value) || 5 }));
                                setUnsavedChanges(true);
                            }}
                            className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded-md focus:border-[#9C6FE4] focus:outline-none"
                        />
                    </div>

                    <div className="flex items-center justify-between p-3 bg-[#35323b] rounded-md">
                        <div>
                            <span className="text-sm text-white">IP Whitelisting</span>
                            <p className="text-xs text-gray-400">Restrict access to specific IP addresses</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={securitySettings.ipWhitelisting}
                                onChange={(e) => {
                                    setSecuritySettings(prev => ({ ...prev, ipWhitelisting: e.target.checked }));
                                    setUnsavedChanges(true);
                                }}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#9C6FE4]"></div>
                        </label>
                    </div>
                </div>
            </div>
        </div>
    );

    // Email Settings Tab
    const EmailTab = () => (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium text-white mb-4">SMTP Configuration</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            SMTP Host
                        </label>
                        <input
                            type="text"
                            value={emailSettings.smtpHost}
                            onChange={(e) => {
                                setEmailSettings(prev => ({ ...prev, smtpHost: e.target.value }));
                                setUnsavedChanges(true);
                            }}
                            className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded-md focus:border-[#9C6FE4] focus:outline-none"
                            placeholder="smtp.gmail.com"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            SMTP Port
                        </label>
                        <input
                            type="number"
                            value={emailSettings.smtpPort}
                            onChange={(e) => {
                                setEmailSettings(prev => ({ ...prev, smtpPort: parseInt(e.target.value) || 587 }));
                                setUnsavedChanges(true);
                            }}
                            className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded-md focus:border-[#9C6FE4] focus:outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Username
                        </label>
                        <input
                            type="text"
                            value={emailSettings.smtpUsername}
                            onChange={(e) => {
                                setEmailSettings(prev => ({ ...prev, smtpUsername: e.target.value }));
                                setUnsavedChanges(true);
                            }}
                            className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded-md focus:border-[#9C6FE4] focus:outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Password
                        </label>
                        <input
                            type="password"
                            value={emailSettings.smtpPassword}
                            onChange={(e) => {
                                setEmailSettings(prev => ({ ...prev, smtpPassword: e.target.value }));
                                setUnsavedChanges(true);
                            }}
                            className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded-md focus:border-[#9C6FE4] focus:outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Encryption
                        </label>
                        <select
                            value={emailSettings.smtpEncryption}
                            onChange={(e) => {
                                setEmailSettings(prev => ({ ...prev, smtpEncryption: e.target.value as 'none' | 'tls' | 'ssl' }));
                                setUnsavedChanges(true);
                            }}
                            className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded-md focus:border-[#9C6FE4] focus:outline-none"
                        >
                            <option value="none">None</option>
                            <option value="tls">TLS</option>
                            <option value="ssl">SSL</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            From Email
                        </label>
                        <input
                            type="email"
                            value={emailSettings.fromEmail}
                            onChange={(e) => {
                                setEmailSettings(prev => ({ ...prev, fromEmail: e.target.value }));
                                setUnsavedChanges(true);
                            }}
                            className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded-md focus:border-[#9C6FE4] focus:outline-none"
                        />
                    </div>
                </div>

                <div className="mt-4">
                    <button className="px-4 py-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded-md flex items-center transition-colors">
                        <heroIconsMap.HiPaperAirplane className="w-4 h-4 mr-2" />
                        Test Email Configuration
                    </button>
                </div>
            </div>
        </div>
    );

    // Database Settings Tab
    const DatabaseTab = () => (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium text-white mb-4">Backup Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex items-center justify-between p-4 bg-[#35323b] rounded-md">
                        <div>
                            <h4 className="text-sm font-medium text-white">Automatic Backups</h4>
                            <p className="text-xs text-gray-400">Enable automatic database backups</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={databaseSettings.backupEnabled}
                                onChange={(e) => {
                                    setDatabaseSettings(prev => ({ ...prev, backupEnabled: e.target.checked }));
                                    setUnsavedChanges(true);
                                }}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#9C6FE4]"></div>
                        </label>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Backup Frequency
                        </label>
                        <select
                            value={databaseSettings.backupFrequency}
                            onChange={(e) => {
                                setDatabaseSettings(prev => ({ ...prev, backupFrequency: e.target.value as 'daily' | 'weekly' | 'monthly' }));
                                setUnsavedChanges(true);
                            }}
                            className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded-md focus:border-[#9C6FE4] focus:outline-none"
                        >
                            <option value="daily">Daily</option>
                            <option value="weekly">Weekly</option>
                            <option value="monthly">Monthly</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Retention Period (days)
                        </label>
                        <input
                            type="number"
                            min="7"
                            max="365"
                            value={databaseSettings.backupRetentionDays}
                            onChange={(e) => {
                                setDatabaseSettings(prev => ({ ...prev, backupRetentionDays: parseInt(e.target.value) || 30 }));
                                setUnsavedChanges(true);
                            }}
                            className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded-md focus:border-[#9C6FE4] focus:outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Max Connections
                        </label>
                        <input
                            type="number"
                            min="10"
                            max="1000"
                            value={databaseSettings.maxConnections}
                            onChange={(e) => {
                                setDatabaseSettings(prev => ({ ...prev, maxConnections: parseInt(e.target.value) || 100 }));
                                setUnsavedChanges(true);
                            }}
                            className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded-md focus:border-[#9C6FE4] focus:outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Query Timeout (seconds)
                        </label>
                        <input
                            type="number"
                            min="5"
                            max="300"
                            value={databaseSettings.queryTimeout}
                            onChange={(e) => {
                                setDatabaseSettings(prev => ({ ...prev, queryTimeout: parseInt(e.target.value) || 30 }));
                                setUnsavedChanges(true);
                            }}
                            className="w-full px-3 py-2 bg-[#35323b] text-white border border-[#2d2a33] rounded-md focus:border-[#9C6FE4] focus:outline-none"
                        />
                    </div>
                </div>

                <div className="flex space-x-4">
                    <button className="px-4 py-2 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white rounded-md flex items-center transition-all">
                        <heroIconsMap.HiCircleStack className="w-4 h-4 mr-2" />
                        Create Backup Now
                    </button>
                    <button className="px-4 py-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded-md flex items-center transition-colors">
                        <heroIconsMap.HiArrowUpTray className="w-4 h-4 mr-2" />
                        View Backup History
                    </button>
                </div>
            </div>
        </div>
    );

    // System Info Tab
    const SystemInfoTab = () => (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#35323b] p-4 rounded-md">
                    <h4 className="text-lg font-medium text-white mb-3">System Information</h4>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                            <span className="text-gray-400">Version:</span>
                            <span className="text-white">StudentFlow v1.0.0</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400">Build:</span>
                            <span className="text-white">2025.05.30.001</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400">Environment:</span>
                            <span className="text-white">Production</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400">Database:</span>
                            <span className="text-white">PostgreSQL 15.2</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400">Server:</span>
                            <span className="text-white">Ubuntu 22.04 LTS</span>
                        </div>
                    </div>
                </div>

                <div className="bg-[#35323b] p-4 rounded-md">
                    <h4 className="text-lg font-medium text-white mb-3">Performance Metrics</h4>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                            <span className="text-gray-400">CPU Usage:</span>
                            <span className="text-white">28%</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400">Memory Usage:</span>
                            <span className="text-white">4.2 GB / 8 GB</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400">Disk Usage:</span>
                            <span className="text-white">65% (250 GB / 500 GB)</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400">Network:</span>
                            <span className="text-white">↑ 2.1 MB/s ↓ 5.8 MB/s</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400">Uptime:</span>
                            <span className="text-white">15 days, 8 hours</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-[#35323b] p-4 rounded-md">
                <h4 className="text-lg font-medium text-white mb-3">System Actions</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <button className="px-4 py-2 bg-gradient-to-r from-[#4FD1C5] to-[#3db9ae] hover:from-[#3db9ae] hover:to-[#2a9d93] text-white rounded-md flex items-center justify-center transition-all">
                        <heroIconsMap.HiArrowPath className="w-4 h-4 mr-2" />
                        Restart System
                    </button>
                    <button className="px-4 py-2 bg-gradient-to-r from-[#F6AD55] to-[#e09b43] hover:from-[#e09b43] hover:to-[#c7853a] text-white rounded-md flex items-center justify-center transition-all">
                        <heroIconsMap.HiArrowDownTray className="w-4 h-4 mr-2" />
                        Export Logs
                    </button>
                    <button className="px-4 py-2 bg-gradient-to-r from-[#63B3ED] to-[#5597ca] hover:from-[#5597ca] hover:to-[#4681b4] text-white rounded-md flex items-center justify-center transition-all">
                        <heroIconsMap.HiWrenchScrewdriver className="w-4 h-4 mr-2" />
                        Maintenance
                    </button>
                    <button className="px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-md flex items-center justify-center transition-all">
                        <heroIconsMap.HiPower className="w-4 h-4 mr-2" />
                        Shutdown
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <div className="p-4">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold mb-2 text-white flex items-center">
                    <heroIconsMap.HiCog className="w-7 h-7 mr-3 text-[#9C6FE4]" />
                    System Settings
                </h1>
                <p className="text-gray-400">Configure system-wide settings and preferences</p>
            </div>

            {/* Success Message */}
            {showSuccessMessage && (
                <div className="mb-6 p-4 bg-green-900/20 border border-green-500 rounded-md">
                    <div className="flex items-center">
                        <heroIconsMap.HiCheckCircle className="w-5 h-5 text-green-500 mr-2" />
                        <span className="text-green-400">Settings saved successfully!</span>
                    </div>
                </div>
            )}

            {/* Unsaved Changes Warning */}
            {unsavedChanges && (
                <div className="mb-6 p-4 bg-yellow-900/20 border border-yellow-500 rounded-md">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <heroIconsMap.HiExclamationTriangle className="w-5 h-5 text-yellow-500 mr-2" />
                            <span className="text-yellow-400">You have unsaved changes</span>
                        </div>
                        <div className="flex space-x-2">
                            <button
                                onClick={() => setUnsavedChanges(false)}
                                className="px-3 py-1 bg-[#35323b] hover:bg-[#423d4a] text-white text-sm rounded-md transition-colors"
                            >
                                Discard
                            </button>
                            <button
                                onClick={saveSettings}
                                disabled={isLoading}
                                className="px-3 py-1 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white text-sm rounded-md transition-all disabled:opacity-50"
                            >
                                {isLoading ? 'Saving...' : 'Save Now'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="flex flex-col lg:flex-row gap-6">
                {/* Sidebar Navigation */}
                <div className="lg:w-64">
                    <nav className="bg-gradient-to-b from-[#26232C] to-[#211e25] rounded-lg shadow-md p-2">
                        {tabs.map((tab) => {
                            const IconComponent = heroIconsMap[tab.icon as keyof typeof heroIconsMap];
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`w-full flex items-center px-3 py-2 text-sm rounded-md transition-all mb-1 ${
                                        activeTab === tab.id
                                            ? 'bg-gradient-to-r from-[#9C6FE4] to-[#8959df] text-white shadow-sm'
                                            : 'text-gray-400 hover:text-white hover:bg-[#35323b]'
                                    }`}
                                >
                                    <IconComponent className="w-5 h-5 mr-3" />
                                    {tab.name}
                                </button>
                            );
                        })}
                    </nav>
                </div>

                {/* Main Content */}
                <div className="flex-1">
                    <div className="bg-gradient-to-b from-[#26232C] to-[#211e25] rounded-lg shadow-md p-6">
                        {activeTab === 'general' && <GeneralTab />}
                        {activeTab === 'security' && <SecurityTab />}
                        {activeTab === 'email' && <EmailTab />}
                        {activeTab === 'database' && <DatabaseTab />}
                        {activeTab === 'notifications' && (
                            <div className="space-y-4">
                                <h3 className="text-lg font-medium text-white mb-4">Notification Preferences</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {Object.entries(notificationSettings).map(([key, value]) => (
                                        <div key={key} className="flex items-center justify-between p-3 bg-[#35323b] rounded-md">
                                            <span className="text-sm text-white capitalize">
                                                {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                                            </span>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={value}
                                                    onChange={(e) => {
                                                        setNotificationSettings(prev => ({ ...prev, [key]: e.target.checked }));
                                                        setUnsavedChanges(true);
                                                    }}
                                                    className="sr-only peer"
                                                />
                                                <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#9C6FE4]"></div>
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        {activeTab === 'system' && <SystemInfoTab />}

                        {/* Action Buttons */}
                        <div className="flex justify-between items-center pt-6 mt-6 border-t border-[#35323b]">
                            <button
                                onClick={resetSettings}
                                className="px-4 py-2 bg-[#35323b] hover:bg-[#423d4a] text-white rounded-md flex items-center transition-colors"
                            >
                                <heroIconsMap.HiArrowUturnLeft className="w-4 h-4 mr-2" />
                                Reset to Defaults
                            </button>
                            
                            <div className="flex space-x-3">
                                <button
                                    onClick={() => setUnsavedChanges(false)}
                                    className="px-4 py-2 bg-[#35323b] hover:bg-[#423d4a] text-gray-300 rounded-md transition-colors"
                                    disabled={!unsavedChanges}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={saveSettings}
                                    disabled={isLoading || !unsavedChanges}
                                    className="px-6 py-2 bg-gradient-to-r from-[#9C6FE4] to-[#8959df] hover:from-[#8959df] hover:to-[#7944d9] text-white rounded-md flex items-center transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isLoading ? (
                                        <>
                                            <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            <heroIconsMap.HiCheck className="w-4 h-4 mr-2" />
                                            Save Settings
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}