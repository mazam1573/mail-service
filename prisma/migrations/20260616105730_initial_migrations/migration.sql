-- CreateTable
CREATE TABLE `emails` (
    `id` VARCHAR(191) NOT NULL,
    `to` VARCHAR(191) NOT NULL,
    `cc` TEXT NULL,
    `bcc` TEXT NULL,
    `from_address` VARCHAR(191) NOT NULL,
    `reply_to` VARCHAR(191) NULL,
    `subject` VARCHAR(191) NOT NULL,
    `html_body` LONGTEXT NULL,
    `text_body` LONGTEXT NULL,
    `status` ENUM('QUEUED', 'PROCESSING', 'SENT', 'FAILED') NOT NULL DEFAULT 'QUEUED',
    `message_id` VARCHAR(191) NULL,
    `idempotency_key` VARCHAR(191) NULL,
    `attempt_count` INTEGER NOT NULL DEFAULT 0,
    `last_error` TEXT NULL,
    `sent_at` DATETIME(3) NULL,
    `failed_at` DATETIME(3) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `emails_idempotency_key_key`(`idempotency_key`),
    INDEX `emails_status_idx`(`status`),
    INDEX `emails_created_at_idx`(`created_at`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
