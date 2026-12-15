// Security Service - Anti-reverse-engineering and API protection
import crypto from 'crypto';

export class SecurityService {
  // Generate secure device ID
  generateDeviceId(): string {
    return crypto.randomBytes(16).toString('hex');
  }

  // Hash sensitive data
  hashData(data: string): string {
    return crypto.createHash('sha256').update(data).digest('hex');
  }

  // Encrypt data
  encrypt(data: string, key: string): string {
    const algorithm = 'aes-256-cbc';
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv(algorithm, Buffer.from(key), iv);
    let encrypted = cipher.update(data, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    return iv.toString('hex') + ':' + encrypted;
  }

  // Decrypt data
  decrypt(encryptedData: string, key: string): string {
    const algorithm = 'aes-256-cbc';
    const parts = encryptedData.split(':');
    const iv = Buffer.from(parts[0], 'hex');
    const encryptedText = parts[1];
    const decipher = crypto.createDecipheriv(algorithm, Buffer.from(key), iv);
    let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
  }

  // Validate JWT token (simplified)
  validateToken(token: string): boolean {
    try {
      // In production, use proper JWT verification
      return token && token.length > 20;
    } catch {
      return false;
    }
  }

  // Rate limiting
  private requestCounts = new Map<string, { count: number; resetTime: number }>();

  checkRateLimit(identifier: string, maxRequests: number = 100, windowMs: number = 60000): boolean {
    const now = Date.now();
    const record = this.requestCounts.get(identifier);
    
    if (!record || now > record.resetTime) {
      this.requestCounts.set(identifier, { count: 1, resetTime: now + windowMs });
      return true;
    }
    
    if (record.count >= maxRequests) {
      return false;
    }
    
    record.count++;
    return true;
  }

  // Sanitize input
  sanitizeInput(input: string): string {
    return input
      .replace(/[<>"'&]/g, '')
      .trim()
      .substring(0, 1000);
  }

  // Detect suspicious activity
  detectSuspiciousActivity(data: any): boolean {
    // Check for common attack patterns
    const suspiciousPatterns = [
      /<script/i,
      /javascript:/i,
      /on\w+\s*=/i,
      /union\s+select/i,
      /drop\s+table/i
    ];
    
    const dataStr = JSON.stringify(data);
    return suspiciousPatterns.some(pattern => pattern.test(dataStr));
  }
}

export const securityService = new SecurityService();
