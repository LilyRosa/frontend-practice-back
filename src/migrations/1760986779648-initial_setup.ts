import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSetup1760986779648 implements MigrationInterface {
    name = 'InitialSetup1760986779648'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "shopping" ("id" SERIAL NOT NULL, "product" character varying NOT NULL, "productGotten" boolean NOT NULL, CONSTRAINT "PK_7e310c863e4d0cc737aee7618fd" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "good_bad" ("id" SERIAL NOT NULL, "message" character varying NOT NULL, "points" integer NOT NULL, "state" character varying NOT NULL, CONSTRAINT "PK_f5a342511823314278a435c79c8" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "places_of_world" ("id" SERIAL NOT NULL, "place" character varying NOT NULL, "description" character varying NOT NULL, "country" character varying NOT NULL, "visited" boolean NOT NULL, CONSTRAINT "PK_7e9d3ec3aaa3f6885635146c800" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "daily_routine" ("id" SERIAL NOT NULL, "activity" character varying NOT NULL, "activityDone" boolean NOT NULL, CONSTRAINT "PK_21caf3cecd9223511e133cff1de" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "day_summary" ("id" SERIAL NOT NULL, "state" character varying NOT NULL, "description" character varying NOT NULL, "day" TIMESTAMP NOT NULL, CONSTRAINT "PK_f19716d9745449b3a997536fa6a" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "day_summary"`);
        await queryRunner.query(`DROP TABLE "daily_routine"`);
        await queryRunner.query(`DROP TABLE "places_of_world"`);
        await queryRunner.query(`DROP TABLE "good_bad"`);
        await queryRunner.query(`DROP TABLE "shopping"`);
    }

}
