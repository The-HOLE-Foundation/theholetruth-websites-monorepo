CREATE TABLE "appeal_processes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"jurisdiction_id" text NOT NULL,
	"internal_appeal_available" boolean DEFAULT true,
	"internal_appeal_deadline_days" integer,
	"internal_appeal_authority" text,
	"internal_appeal_process" text,
	"external_appeal_body" text,
	"external_appeal_deadline_days" integer,
	"external_appeal_fee_required" boolean DEFAULT false,
	"external_appeal_fee" numeric(10, 2),
	"judicial_appeal_deadline_days" integer,
	"judicial_appeal_venue" text,
	"in_camera_review_available" boolean DEFAULT false,
	"attorney_fees_available" boolean DEFAULT false,
	"attorney_fees_criteria" text,
	"attorney_fees_statute" text,
	"burden_of_proof" text,
	"standard_of_review" text,
	"appeal_decision_deadline_days" integer,
	"appeal_statute" text,
	"verified_date" timestamp,
	"verified_source" text,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "exemptions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"jurisdiction_id" text NOT NULL,
	"category" text NOT NULL,
	"subcategory" text,
	"citation" text NOT NULL,
	"description" text NOT NULL,
	"scope" text,
	"is_mandatory" boolean DEFAULT true,
	"has_balancing_test" boolean DEFAULT false,
	"balancing_test_description" text,
	"has_public_interest_override" boolean DEFAULT false,
	"public_interest_criteria" text,
	"leading_cases" text,
	"verified_date" timestamp,
	"verified_source" text,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "fee_structures" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"jurisdiction_id" text NOT NULL,
	"search_fee_allowed" boolean DEFAULT false,
	"search_fee_amount" numeric(10, 2),
	"search_fee_notes" text,
	"copy_fee_per_page" numeric(10, 2),
	"copy_fee_notes" text,
	"electronic_fee" numeric(10, 2),
	"electronic_fee_notes" text,
	"certification_fee" numeric(10, 2),
	"other_fees" text,
	"fee_waiver_available" boolean DEFAULT false,
	"fee_waiver_criteria" text,
	"fee_waiver_statute" text,
	"public_interest_reduction" boolean DEFAULT false,
	"public_interest_criteria" text,
	"indigency_waiver_available" boolean DEFAULT false,
	"indigency_waiver_criteria" text,
	"maximum_fee" numeric(10, 2),
	"fee_estimate_required" boolean DEFAULT false,
	"fee_statute" text,
	"waiver_statute" text,
	"verified_date" timestamp,
	"verified_source" text,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "jurisdictions" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"short_name" text,
	"type" text NOT NULL,
	"statute_name" text,
	"statute_citation" text,
	"population" integer,
	"capital_city" text,
	"official_website" text,
	"is_active" boolean DEFAULT true,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "processing_requirements" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"jurisdiction_id" text NOT NULL,
	"initial_response_days" integer,
	"response_unit" text,
	"response_description" text,
	"extension_allowed" boolean DEFAULT false,
	"extension_max_days" integer,
	"extension_conditions" text,
	"ag_review_allowed" boolean DEFAULT false,
	"ag_review_timeline" text,
	"production_deadline_days" integer,
	"production_deadline_unit" text,
	"expedited_available" boolean DEFAULT false,
	"expedited_criteria" text,
	"expedited_timeline" text,
	"response_time_statute" text,
	"extension_statute" text,
	"verified_date" timestamp,
	"verified_source" text,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "statute_texts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"jurisdiction_id" text NOT NULL,
	"full_text" text,
	"statute_name" text,
	"statute_citation" text,
	"last_amended" text,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "appeal_processes" ADD CONSTRAINT "appeal_processes_jurisdiction_id_jurisdictions_id_fk" FOREIGN KEY ("jurisdiction_id") REFERENCES "public"."jurisdictions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "exemptions" ADD CONSTRAINT "exemptions_jurisdiction_id_jurisdictions_id_fk" FOREIGN KEY ("jurisdiction_id") REFERENCES "public"."jurisdictions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "fee_structures" ADD CONSTRAINT "fee_structures_jurisdiction_id_jurisdictions_id_fk" FOREIGN KEY ("jurisdiction_id") REFERENCES "public"."jurisdictions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "processing_requirements" ADD CONSTRAINT "processing_requirements_jurisdiction_id_jurisdictions_id_fk" FOREIGN KEY ("jurisdiction_id") REFERENCES "public"."jurisdictions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "statute_texts" ADD CONSTRAINT "statute_texts_jurisdiction_id_jurisdictions_id_fk" FOREIGN KEY ("jurisdiction_id") REFERENCES "public"."jurisdictions"("id") ON DELETE no action ON UPDATE no action;