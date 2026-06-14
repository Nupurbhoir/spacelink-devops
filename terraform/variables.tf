variable "aws_region" {
  description = "The AWS region"
  type        = string
  default     = "us-east-1"
}

variable "cluster_name" {
  description = "Name of the EKS cluster"
  type        = string
  default     = "spacelink-telemetry-cluster"
}

variable "environment" {
  description = "Environment name"
  type        = string
  default     = "production"
}
