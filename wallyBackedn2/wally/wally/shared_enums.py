from django.db import models

class StatusEnum(models.TextChoices):
    ACTIVE = 'active', 'Active'
    INACTIVE = 'inactive', 'Inactive'

class TransactionStatusEnum(models.TextChoices):
    APPROVED = 'approved', 'Approved'
    DECLINED = 'declined', 'Declined'
    PENDING = 'pending', 'Pending'

class GoalStatusEnum(models.TextChoices):
    ACTIVE = 'active', 'Active'
    COMPLETED = 'completed', 'Completed'

class AlertStatusEnum(models.TextChoices):
    READ = 'read', 'Read'
    UNREAD = 'unread', 'Unread'
