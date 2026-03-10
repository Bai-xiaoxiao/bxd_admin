/**
 * PM2 Configuration
 * 用于生产环境部署
 */

module.exports = {
  apps: [
    {
      name: 'bxd-admin-backend',
      script: './dist/index.js',
      instances: 'max',
      exec_mode: 'cluster',
      watch: false,
      ignore_watch: ['node_modules', 'logs', 'dist'],
      watch_options: {
        followSymlinks: false,
      },
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      env_file: './.env',
      error_file: './logs/app-error.log',
      out_file: './logs/app-out.log',
      log_file: './logs/app-combined.log',
      time: true,
      merge_logs: true,
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      min_uptime: '30s',
      max_restarts: 10,
      restart_seuil: 10,
      autorestart: true,
      max_memory_restart: '500M',
      cron_restart: '',
      wait_ready: false,
      listen_timeout: 10000,
      kill_timeout: 3000,
      stop_timeout: 3000,
      post_deploy: 'pnpm install && pnpm build',
      env_development: {
        NODE_ENV: 'development',
      },
      env_production: {
        NODE_ENV: 'production',
      },
    },
  ],
};
